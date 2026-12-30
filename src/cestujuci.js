// Cestujúci na nástupištiach: čakajú, prechádzajú sa, a keď vlak zastaví, vystúpia a nastúpia dverami vozňov.
// Kto čaká, ako vyzerá a kde stojí, vychádza zo stanice a z čísla vlaku, preto to všetci hráči vidia rovnako.
// Všetci sú jedno hromadné kreslenie, chôdzu hýbe grafická karta. Pohybujú sa v súradniciach nástupišťa: u = pozdĺž, o = naprieč.
import { podNohami } from './zem-ludi.js';
import * as THREE from 'three';
import { POC } from './rocne.js';
import { hash2 } from './nature.js';
import { Chodci } from './chodci.js';
import { profilCesty } from './povrch.js';
import { Prechody, naPrechode, volnaCesta, chybaju, poPrechodoch } from './cesta-stanica.js';
import { obsad } from './modely/vagony/ludia.js';
import * as Vylet from './vylet.js';
import * as Oslava from './oslava.js';
import * as Fan from './zapas.js';
import { postava, material, podoba, chlad, kto, vRuke, KROK } from './dav-model.js';
import { nah, cislo, rad, zRetazca, miesto as bodMapy } from './plan-aut.js';
import { F, R as CERV, CR } from './modely/vagony/spolocne.js';

export const BICYKLE = [0x1c1d20, 0xb02a22, 0x2a62a8, 0x2f6b3f, 0xe9eaec, 0x8d949b, 0xd9a02a, 0x5a2f6a];
const DOSAH = 650, RYCH = 1.3, SCH = 1.41, DV = 11.2;
const PLET = [0xe8b896, 0xdca683, 0xf0c6a6, 0xc98f6a, 0xe3b08c, 0xa8714d], VLASY = [0x2a1c14, 0x4a3020, 0x6b4a2c, 0xb08a50, 0x16120f, 0x9a9690, 0x7a3a1c], HORE = [0x2f4a6b, 0x8c2f2f, 0x3f5f45, 0xc9c3b4, 0x44403c, 0xb77a34, 0x6a4a72, 0x2a7a86, 0xd9d6cf, 0x7a2f4a, 0x54606a, 0xc4a23a], DOLE = [0x24304a, 0x2b2b2e, 0x4c4238, 0x3a4a63, 0x6b6456];
const lin = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; }, P_ = PLET.map(lin), V_ = VLASY.map(lin), H_ = HORE.map(lin), D_ = DOLE.map(lin);

/** otvorené dvere vozňa: tmavý vchod a krídlo odklopené von */
function dvereG() {
  const p = [], n = [], c = [], kv = (x, y, z, w, h, d, col) => { const g = new THREE.BoxGeometry(w, h, d).toNonIndexed(), k = new THREE.Color(col); for (let i = 0; i < g.attributes.position.count; i++) { p.push(g.attributes.position.getX(i) + x, g.attributes.position.getY(i) + y, g.attributes.position.getZ(i) + z); n.push(g.attributes.normal.getX(i), g.attributes.normal.getY(i), g.attributes.normal.getZ(i)); c.push(k.r, k.g, k.b); } };
  kv(0.012, 1.02, 0, 0.024, 2.02, 0.8, 0x2a2119); kv(0.02, 1.96, 0, 0.03, 0.05, 0.5, 0xffe9b8); kv(0.39, 0.5, 0.43, 0.76, 0.96, 0.04, CERV); kv(0.39, 1.0, 0.43, 0.76, 0.06, 0.045, CR); kv(0.39, 1.92, 0.43, 0.76, 0.16, 0.04, CR); for (const x of [0.06, 0.72]) kv(x, 1.44, 0.43, 0.1, 0.84, 0.04, CR); kv(0.39, 1.44, 0.43, 0.56, 0.82, 0.015, 0x26343b);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g;
}

const f3 = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; }, VESTA = f3(0xd8e02a), UCIT = f3(0xb5302c), TURISTI = [0xc4561c, 0x2a7ac4, 0x3f8a4a, 0xb8343c, 0xd9a02a].map(f3);
export class Cestujuci {
  constructor(scene, world, net, max = 180) {
    Object.assign(this, { scene, world, net, max, L: [], st: new Map(), sloty: new Map(), vl: new Map(), ob: new Map(), t: 0, tS: 0 }); this.N = 300; this.S = [1, 0].map((jem) => { const g = postava(jem), A = {}, [m, d] = material(jem);
    for (const [k, s] of [['im', 4], ['iw', 4], ['c0', 3], ['c1', 3], ['c2', 3], ['c3', 3], ['iv', 4]]) { const a = A[k] = new THREE.InstancedBufferAttribute(new Float32Array(this.N * s), s); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); } g.instanceCount = 0;
    const o = new THREE.Mesh(g, m); o.customDepthMaterial = d; o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; scene.add(o); return { g, A, o, n: 0 }; });
    const v = this.dv = new THREE.InstancedMesh(dvereG(), new THREE.MeshLambertMaterial({ vertexColors: true }), 160); v.count = 0; v.frustumCulled = false; v.castShadow = true; scene.add(v); this.panely = new Prechody(scene); this.gen = -1; this.chodci = new Chodci(world, net, (h) => this.vzhlad(h)); this.chodci.kStanici = (x, z, h) => this.zVozidla(x, z, h); this.chodci.naPerone = (p, x, z, m) => this.naPerone(p, x, z, m);
  }
  /** stupeň ľudí zblízka podľa kvality hry: 1 mobil a nízka (tvár), 2 PC (aj látky), 3 Ultra (jemnejšie telo, prsty, lesk); v diaľke a v počte kreslení sa nemení nič */
  stupen(n) {
    if (n === this.stup) return; this.stup = n; const q = this.S[0], M = this.mt || (this.mt = {}), T = this.tl || (this.tl = {}), u = n > 2 ? 2 : 1; if (!M[n]) M[n] = material(n); [q.o.material, q.o.customDepthMaterial] = M[n]; T[1] = T[1] || q.g;
    if (!T[u]) { T[u] = postava(u); for (const k in q.A) T[u].setAttribute(k, q.A[k]); } T[u].instanceCount = q.g.instanceCount; q.g = q.o.geometry = T[u];
  }
  reset() { this.chodci.reset(); this.L = []; this.st.clear(); this.sloty.clear(); this.vl.clear(); this.ob.clear(); for (const q of this.S) q.g.instanceCount = 0; this.dv.count = 0; }
  zap(on) { this.on = on; for (const q of this.S) q.o.visible = on; this.dv.visible = on; this.panely.o.visible = on && this.panely.o.count > 0; if (!on) this.reset(); }

  // --- nástupište ako rovná plocha
  os(p) { if (p.os) return p.os; let s = 0; const O = p.rows.map((r, i) => { const x = (r[0] + r[2]) / 2, z = (r[1] + r[3]) / 2, W = Math.hypot(r[2] - r[0], r[3] - r[1]) || 1; if (i) { const q = p.rows[i - 1]; s += Math.hypot(x - (q[0] + q[2]) / 2, z - (q[1] + q[3]) / 2); } return { x, z, y: r[4] + 0.38, W, ax: (r[2] - r[0]) / W, az: (r[3] - r[1]) / W, s }; }); return (p.os = { O, L: s, W: O.reduce((a, q) => a + q.W, 0) / O.length }); }
  miesto(p, u, o, q = {}) { const { O } = this.os(p); let i = 1; while (i < O.length - 1 && O[i].s < u) i++; const a = O[i - 1], b = O[i], k = (u - a.s) / (b.s - a.s || 1), l = (v) => a[v] + (b[v] - a[v]) * k, h = Math.max(0.1, l('W') / 2 - 0.3); /* nástupište sa zužuje: nikto nestojí mimo jeho hrany */ o = Math.max(-h, Math.min(h, o)); q.x = l('x') + l('ax') * o; q.z = l('z') + l('az') * o; q.y = l('y'); return q; }
  /** bod sveta v súradniciach nástupišťa: [u, o, šírka] alebo null, keď je ďalej ako m od hrany */
  naPerone(p, x, z, m = 0.6) { const { O } = this.os(p); let n = null, D = 1e9; for (let i = 1; i < O.length; i++) { const a = O[i - 1], b = O[i], dx = b.x - a.x, dz = b.z - a.z, l2 = dx * dx + dz * dz || 1, k = ((x - a.x) * dx + (z - a.z) * dz) / l2; if (k < -0.05 || k > 1.05) continue; const X = a.x + dx * k, Z = a.z + dz * k, d = Math.hypot(X - x, Z - z); if (d < D) { D = d; const W = a.W + (b.W - a.W) * k; if (d < W / 2 + m) n = [a.s + (b.s - a.s) * k, (x - X) * a.ax + (z - Z) * a.az, W]; else n = null; } } return n; }

  /** ďalšia „náhoda“ tohto človeka */
  nq(q) { return nah(q.h, 1000 + (q.hi = (q.hi || 0) + 1)); }
  /** číslo stanice a číslo vlaku, rovnaké u všetkých hráčov; môj vlak je u ostatných h + číslo hráča */
  klStanice(i) { const s = this.net.stations[i]; return cislo(s.lon, s.lat); }
  klVlaku(id) { return zRetazca(id === 'ja' ? 'h' + (this.ja ? this.ja() : 0) : String(id)); }
  vzhlad(h) { const r = h === undefined ? Math.random : rad(h); return { fl: (r() < 0.5 ? 1 : 0) + (r() < 0.18 ? 4 : 0), m: 0.93 + r() * 0.13, c0: P_[r() * P_.length | 0], c1: H_[r() * H_.length | 0], c2: D_[r() * D_.length | 0], c3: V_[r() * V_.length | 0] }; }
  /** novy človek pri stanici; starší idú pomalšie, s paličkou, kočíkom ani nákupom už nikto netiahne kufor */
  novy(p, u, o, stav, h = Math.random() * 2 ** 31 | 0) { const r = rad(h), c = { h, p, u, o, stav, x: 0, y: 0, z: 0, a: r() * 6.28, v: 0, f: r() * 6, fl: (r() < 0.5 ? 1 : 0) + (r() < 0.22 ? 2 : 0) + (r() < 0.3 ? 4 : 0), m: 0.93 + r() * 0.13, r: RYCH * (0.85 + r() * 0.35), t: r() * 9, k: 0, c0: P_[r() * P_.length | 0], c1: H_[r() * H_.length | 0], c2: D_[r() * D_.length | 0], c3: V_[r() * V_.length | 0] }; if (this.prsi && stav !== 'vystup' && !p.kryte && r() < 0.85) { c.dz = true; c.fl &= ~2; } /* perón bez prístrešku: v daždi s dáždnikom */ c.typ = kto(h); if (c.typ) { c.fl &= ~2; c.r *= KROK[c.typ]; if (c.typ === 1) c.fl &= ~4; } this.L.push(c); this.miesto(p, u, o, c); return c; }
  /** bod na obryse budovy najbližšie k miestu */
  stena(b, x, z) { let n = null, m = 1e9; b.pts.forEach((a, i) => { const c = b.pts[(i + 1) % b.pts.length], dx = c[0] - a[0], dz = c[1] - a[1], k = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))), X = a[0] + dx * k, Z = a[1] + dz * k, d = Math.hypot(X - x, Z - z); if (d < m) { m = d; n = [X, Z]; } }); return n; }
  bezKolaji(a, b) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(l / 0.7); for (let i = 1; i <= n; i++) if (this.net.near(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, 2) < 0.8) return false; return true; }
  /** kde sa na nástupište vchádza: u, o a cesta k budove (po chodníku z mapy cez koľaje, alebo rovno, ak medzi nimi nie je koľaj); bez cesty je tam podchod */
  vchod(p) {
    const B = this.world.buildings, K = this.chodci.lines.filter((l) => !l.ul && !l.f.b), Pm = this.prechodyMapy(), k = B.length + ':' + K.length + ':' + Pm.length; if (p.vch && p.vk === k) return p.vch; p.vk = k;
    const { O, L } = this.os(p), s = this.net.stations[p.st], Bs = B.filter((q) => q.st === p.st).sort((q, r) => r.r - q.r), b = Bs[0], X = b ? b.c[0] : s.x, Z = b ? b.c[1] : s.z; let u = L / 2, m = 1e9; for (const r of O) { const d = Math.hypot(r.x - X, r.z - Z); if (d < m) { m = d; u = r.s; } } u = Math.max(1.5, Math.min(L - 1.5, u)); const V = { u, o: 0, cesta: null, nove: [] };
    // k najbližšej stene niektorej z budov stanice, nie k najväčšej: tou býva aj sklad na druhom konci
    const kStene = (c, P) => { let n = null, D = 90; for (const q of Bs) { if (q.r < 2 || !q.pts) continue; const w = this.stena(q, ...c), d = Math.hypot(w[0] - c[0], w[1] - c[1]); if (d < D && volnaCesta(this, p, c, w, P)) { D = d; n = w; } } return n; }, os = (h) => Math.max(-1, Math.min(1, h[1])) * Math.max(0.1, h[2] / 2 - 0.6);
    let naj = 130; for (const l of K) { const g = l.g; for (let i = 2; i < g.length; i += 2) { const n = Math.max(1, Math.ceil(Math.hypot(g[i] - g[i - 2], g[i + 1] - g[i - 1]) / 0.8)); for (let j = 0; j < n; j++) { const x = g[i - 2] + (g[i] - g[i - 2]) * j / n, z = g[i - 1] + (g[i + 1] - g[i - 1]) * j / n, d = Math.hypot(x - X, z - Z); if (d >= naj) continue; const h = this.naPerone(p, x, z, 0); if (!h || Math.abs(h[1]) > 0.5) continue;
      const e = Math.hypot(g[g.length - 2] - X, g[g.length - 1] - Z) < Math.hypot(g[0] - X, g[1] - Z), C = [[x, z]]; if (e) for (let q = i; q < g.length; q += 2) C.push([g[q], g[q + 1]]); else for (let q = i - 2; q >= 0; q -= 2) C.push([g[q], g[q + 1]]); const c = C[C.length - 1]; if (Math.hypot(c[0] - X, c[1] - Z) > d + 1) continue;
      const N = chybaju(this, C, Pm); if (!N) continue; const w = kStene(c, Pm.concat(N)); if (w) C.push(w); naj = d; Object.assign(V, { u: h[0], o: os(h), cesta: C, nove: N }); } } }
    if (!V.cesta && b) { const a = this.miesto(p, u, 0, {}), w = kStene([a.x, a.z], []); if (w) V.cesta = [[a.x, a.z], w]; }
    if (!V.cesta && b && Pm.length) { const q = poPrechodoch(this, p, X, Z, Pm), w = q && kStene(q.C[q.C.length - 1], Pm); if (w && q.C.every((c, i) => !i || volnaCesta(this, p, q.C[i - 1], c, Pm))) Object.assign(V, { u: Math.max(1.5, Math.min(L - 1.5, q.u)), o: 0, cesta: [...q.C, w] }); }
    if (V.cesta) V.u = Math.max(0, Math.min(L, V.u)); return (p.vch = V);
  }
  /** spevnené prechody cez koľaje, ktoré má okolie stanice v údajoch */
  prechodyMapy() { const o = this.world.land && this.world.land.okolie; return o && o.priechody ? o.priechody() : []; }
  /** všetky prechody: z údajov aj tie, ktoré sú nakreslené na chodníku k nástupišťu */
  priechody() { const N = []; for (const p of this.world.platforms) if (p.vch) for (const q of p.vch.nove) if (!naPrechode(N, q.x, q.z, 0.5)) N.push(q); return { N, P: this.prechodyMapy().concat(N) }; }
  /** výška povrchu: nástupište, koľaj s priechodom alebo terén */
  zem(x, z, y) { for (const p of this.world.platforms) { const q = p.rows[p.rows.length >> 1]; if (p.rows.length < 2 || Math.abs(q[0] - x) + Math.abs(q[1] - z) > this.os(p).L + 40) continue; const n = this.naPerone(p, x, z, 0.1); if (n) return this.miesto(p, n[0], 0, this._z || (this._z = {})).y; } for (const { ob: [X, Z, ux, uz, a, b, c, d], y: h } of this.world.dlazby || []) { const dx = x - X, dz = z - Z, u = dx * ux + dz * uz, v = -dx * uz + dz * ux; if (u >= a && u <= b && v >= c && v <= d) return h; } { const q = this.prie && naPrechode(this.prie, x, z, 0.05); if (q) return q.y; } const l = this.world.land && this.world.land.t ? podNohami(this.world.land, x, z) : null, t = l === null || l === undefined ? y : l + 0.03, d = this.net.near(x, z, 3.1); if (d < 3.1) { const r = this.net.yNear(x, z, 4); if (r !== null) return this.world.crossings.some((c) => Math.abs(c.x - x) < 6 && Math.abs(c.z - z) < 6) ? Math.max(t, r + 0.02) : Math.max(d > 1.95 ? t : -1e9, r - 0.17 - Math.max(0, d - 1.95) * 0.39); } return t; }
  /** výška na ceste k budove: schody, rampy a dlažba podľa skutočného modelu stanice */
  schody(q) { const V = q.V, z = this.zem(q.x, q.z, q.y); if (!V || !V.cesta) return z; if (!V.pv) { V.pv = profilCesty(this.world, V.cesta, (x, y, h) => this.zem(x, y, h), this.miesto(q.p, V.u, V.o, {}).y); if (!V.pv) return z; } let n = null, m = 1.5; for (const p of V.pv) { const d = Math.hypot(p[0] - q.x, p[1] - q.z); if (d < m) { m = d; n = p; } } return n ? n[2] : z; }
  /** dá sa vstúpiť na koľaj? nie, keď tam vlak stojí alebo sa blíži */
  volno(x, z) {
    const v = this._f || (this._f = new THREE.Vector3()); for (const { v: r, V } of this.T || []) { const w0 = V.voz[0], ide = Math.abs(r ?? V.lv ?? 0), dos = 30 + ide * 9; if (V.H && V.net.edges[V.H.e]) { const h = V.net.at(V.H.e, V.H.s, this._h || (this._h = {})); if (Math.hypot(h.x - x, h.z - z) < (ide > 0.3 ? dos : w0 ? 0 : 18)) return false; }
      for (const w of V.voz) { const g = w.G.position, d = Math.hypot(g.x - x, g.z - z); if (ide > 0.3) { if (d < dos) return false; continue; } if (d > 45) continue; let pol = (w.z && w.z.len ? w.z.len : 25) / 2 + 1.4, sl = 0; if (w === w0 && V.loko && V.H && V.net.edges[V.H.e]) { const h = V.net.at(V.H.e, V.H.s, this._h || (this._h = {})); w.G.worldToLocal(v.set(h.x, g.y, h.z)); sl = Math.sign(v.z); } w.G.worldToLocal(v.set(x, g.y, z)); if (sl && v.z * sl > 0) pol += V.loko.len || 0; /* skutočná dĺžka vozňa, pred prvým stojí rušeň */ if (Math.abs(v.x) < 2.6 && Math.abs(v.z) < pol) return false; } } return true;
  }
  /** stojí na priechode cez koľaj na ceste V vlak? */
  zatarasena(V) {
    if (!V.cesta) return false; if (!V.kr) { V.kr = []; for (let i = 1; i < V.cesta.length; i++) { const [a, b] = V.cesta[i - 1], [c, d] = V.cesta[i], n = Math.ceil(Math.hypot(c - a, d - b) / 0.8); let bol = false; for (let k = 0; k <= n; k++) { const x = a + (c - a) * k / n, z = b + (d - b) * k / n, na = this.net.near(x, z, 2) < 1; if (na && !bol) V.kr.push([x, z]); bol = na; } } } return V.kr.some(([x, z]) => !this.volno(x, z));
  }
  /** cez koľaj sa nedá: neostane stáť pri hrane v zhluku, ale rozíde sa po nástupišti a skúsi to neskôr */
  pocka(q) { const V = this.vchod(q.p), L = this.os(q.p).L, h = Math.max(0.15, this.os(q.p).W / 2 - 0.85); q.stav = 'prichod'; q.V = q.cesta = null; q.bx = undefined; q.caka = 6 + this.nq(q) * 8; q.dom = undefined; const n = this.naPerone(q.p, q.x, q.z, 1); if (n) { q.u = n[0]; q.o = n[1]; } q.cu = Math.max(1.5, Math.min(L - 1.5, V.u + (this.nq(q) - 0.5) * 34)); q.co = (this.nq(q) * 2 - 1) * h; }
  /** chôdza po ceste mimo nástupišťa, pred koľajou sa rozhliadne; true = je v cieli */
  poCeste(q, dt) {
    const c = q.cesta[q.ci]; if (!c) return true; if (q.bx === undefined) { q.bx = (this.nq(q) - 0.5) * 1.1; q.bz = (this.nq(q) - 0.5) * 1.1; } const dx = c[0] + q.bx - q.x, dz = c[1] + q.bz - q.z, d = Math.hypot(dx, dz); if (d < 0.15) { q.ci++; return q.ci >= q.cesta.length; } const s = Math.min(q.r * dt, d), x = q.x + dx / d * s, z = q.z + dz / d * s, a = this.net.near(q.x, q.z, 3), b = this.net.near(x, z, 3); this.natoc(q, Math.atan2(-dx, -dz), dt * 6);
    if (b < 1.7 && a >= 1.7) { if ((q.tr = (q.tr || 0) - dt) > 0) return false; if (!this.volno(q.x + dx / d * 1.6, q.z + dz / d * 1.6)) { q.tr = 0.6; if (q.stav === 'odchadza' && (q.blok = (q.blok || 0) + 1) > 3) { q.blok = 0; this.pocka(q); } return false; } }
    q.x = x; q.z = z; q.v = q.r; const y = this.schody(q); q.y += (y - q.y) * Math.min(1, dt * 9); return false;
  }
  /** pohľad ku koľaji pri bližšej hrane */
  kKolaji(q) { const bok = q.typ === 2 ? 1.5708 : 0; /* kočík stojí pozdĺž nástupišťa, nie nad koľajou */ const a = this.miesto(q.p, q.u, 0, {}), b = this.miesto(q.p, q.u, q.o >= 0 ? 1 : -1, {}); return Math.atan2(-(b.x - a.x), -(b.z - a.z)) + bok + (this.nq(q) - 0.5) * (bok ? 0.3 : 1.3); }
  /** miesto na čakanie: pri vchode od budovy, ďalej od hrany a mimo lámp a lavičiek v strede */
  cakaj(p, r = Math.random) { if (this.prsi && p.kryte && r() < 0.75) { const K = [...p.kryte.values()], e = K[r() * K.length | 0], O = this.os(p).O; if (O[e.i]) return [(O[e.i - 1].s + O[e.i].s) / 2 + (r() * 2 - 1) * e.l, e.o + (r() * 2 - 1) * e.h]; } /* v daždi pod strechou */ const { L, W } = this.os(p), h = Math.max(0.15, W / 2 - 0.85), o = (0.45 + r() * 0.55) * h * (r() < 0.5 ? -1 : 1); const mid = this.vchod(p).u + (r() + r() - 1) * Math.min(L * 0.42, 75); return [Math.max(1.5, Math.min(L - 1.5, mid)), o]; }

  /** niekde čaká školský výlet s učiteľkou alebo partia turistov; pre tú istú stanicu a vlak vždy rovnako. Vráti miesto n-tého čakajúceho v skupine alebo null */
  skupinka(i, kv, n, hod, chce, pl) {
    const h = cislo(this.klStanice(i), kv, 901), u = nah(h, 1), typ = this.skupinaTyp || (u < 0.13 && hod > 7 && hod < 17 ? 'vylet' : u > 0.6 && u < Oslava.SANCA(this.chodci.plan.cas()) && hod > 9 && hod < 19.5 ? 'svadba' : u > 0.68 && u < Fan.SANCA(this.chodci.plan.cas(), hod) ? 'fanusikovia' : u > 0.8 && hod > 5.5 && hod < 20 ? 'turisti' : u > 0.13 && u < 0.6 && hod > 6 && hod < 19 && chlad() > 0.8 && POC.uAlt.value + pl[0].rows[0][4] > 560 ? 'lyziari' : ''), N = typ === 'fanusikovia' ? 5 + (nah(h, 2) * 4 | 0) : typ === 'svadba' ? 8 + (nah(h, 2) * 4 | 0) : typ === 'vylet' ? 9 + (nah(h, 2) * 5 | 0) : typ ? 3 + (nah(h, 2) * 3 | 0) : 0, k = n - 2; if (!N || k < 0 || k >= N || chce < N + 3) return null;
    const p = pl[nah(h, 3) * pl.length | 0], { L, W } = this.os(p), s = nah(h, 4) < 0.5 ? 1 : -1, r = Math.max(0.3, W / 2 - 0.9), st = Math.max(6, Math.min(L - 6, this.vchod(p).u + (nah(h, 5) - 0.5) * 40)); if (typ === 'vylet' && !k) return { typ, k, p, u: st, o: s * Math.max(0, r - 1.3) }; if (typ === 'svadba' && k < 2) return { typ, k, p, u: st + (k ? 0.32 : -0.32), o: s * Math.max(0.1, r) }; const rad = typ === 'vylet' ? 5 : typ === 'svadba' ? 4 : 3, j = (k - (typ === 'vylet' ? 1 : 0)), a = nah(h, k, 6) - 0.5; return { typ, k, p, u: Math.max(1.5, Math.min(L - 1.5, st + ((j % rad) - (rad - 1) / 2) * 0.72 + a * 0.3)), o: s * Math.max(0.1, r - (typ === 'svadba' ? 1.1 : 0) - Math.floor(j / rad) * 0.6 + a * 0.15) };
  }
  clenSkupinky(q, { typ, k }) { q.typ = 0; q.r = RYCH; q.sk = typ; if (typ === 'svadba') return Oslava.oblec(q, k); if (typ === 'fanusikovia') return Fan.oblec(q, k); if (typ === 'vylet') { if (k) { q.dieta = true; q.fl = (q.fl & 1) | 4; q.c1 = VESTA; } else { q.fl = 1; q.dieta = false; q.c1 = UCIT; } } else { q.dieta = false; q.fl = (q.fl & 1) | (typ === 'lyziari' ? 0 : 4); q.lyz = typ === 'lyziari'; q.c1 = TURISTI[k % TURISTI.length]; } }

  /** stanice v okolí: kto čaká, sa doplní; ďaleké sa zrušia */
  stanice(c, hod) {
    const S = new Map(); for (const p of this.world.platforms) { const q = p.rows[p.rows.length >> 1]; if (p.rows.length < 2 || Math.hypot(q[0] - c.x, q[1] - c.z) > DOSAH || this.os(p).W < 1.2 || this.os(p).L < 12) continue; if (!S.has(p.st)) S.set(p.st, []); S.get(p.st).push(p); }
    const P = new Set([...S.values()].flat()); this.L = this.L.filter((q) => P.has(q.p)); const den = hod < 4.5 || hod > 23 ? 0.2 : hod < 6 || hod > 20.5 ? 0.5 : (hod > 6.4 && hod < 8.5) || (hod > 14 && hod < 17.5) ? 1.25 : 0.85;
    for (const [i, vs] of S) { const s = this.net.stations[i], N = this.nastupistia ? this.nastupistia(i, vs) : null, pl = N && N.length ? N.slice() : vs, h = hash2(Math.round(s.lon / 1e3), Math.round(s.lat / 1e3)), chce = Math.min(this.max * 0.55, Math.round((s.halt ? 6 + h % 9 : 10 + pl.length * 6 + h % 14) * den * this.podlaVlaku(i))), prve = !this.st.has(i), je0 = pl === vs ? 0 : this.L.filter((q) => q.p.st === i && q.stav === 'stoji' && !pl.includes(q.p)).slice(0, 4).forEach((q) => { const V = this.vchod(q.p); q.stav = 'prec'; q.cu = V.u; q.co = V.o; }), je = this.L.filter((q) => q.p.st === i && !q.caka && (q.stav === 'stoji' || q.stav === 'prichod' || q.stav === 'prichadza')).length; void je0; this.st.set(i, 1); if (this.vlakDo) this.predBudovou(i, vs, chce ? 0 : Math.min(8, Math.round((s.halt ? 1 : 2 + vs.length + h % 3) * den)), prve); for (let k = je; k > (chce ? chce + 4 : 0) && k > je - (chce ? 1 : 10); k--) { const q = this.L.find((q) => q.p.st === i && !q.caka && q.stav === 'stoji'); if (q) { const V = this.vchod(q.p); q.stav = 'prec'; q.cu = V.u; q.co = V.o; } }
      const kv = this.vlakKl ? zRetazca(this.vlakKl(i)) : 0, sl = this.sloty.get(i), B = sl && sl.kv === kv ? sl.B : new Set(); if (!sl || sl.kv !== kv) this.sloty.set(i, { kv, B }); if (chce && pl.length > 1) { for (const p of pl) if (!p.kl) { const m = p.rows[p.rows.length >> 1]; p.kl = bodMapy(this.net, m[0], m[1]); } pl.sort((a, b) => a.kl - b.kl); }
      for (let n = 0, pr = 0; n < chce && this.L.length < this.max; n++) { if (B.has(n)) continue; if (!prve && (++pr > 3 || je + pr > chce)) break; if (!prve && this.zatarasena(this.vchod(pl[0]))) break; B.add(n); const hs = cislo(this.klStanice(i), kv, n), rs = rad(cislo(hs, 9)), sk = this.skupinka(i, kv, n, hod, chce, pl), p = sk ? sk.p : pl[rs() * pl.length | 0], [u, o] = sk ? [sk.u, sk.o] : this.cakaj(p, rs); if (prve) { const q = this.novy(p, u, o, 'stoji', hs); if (sk) this.clenSkupinky(q, sk); } else { const V = this.vchod(p), q = this.novy(p, V.u, V.o, 'prichod', hs); if (sk) this.clenSkupinky(q, sk); q.cu = u; q.co = o; if (V.cesta) { q.stav = 'prichadza'; q.V = V; q.cesta = [...V.cesta].reverse(); q.ci = 1; [q.x, q.z] = q.cesta[0]; q.y = this.schody(q); } } } }
    for (const i of this.st.keys()) if (!S.has(i)) this.st.delete(i);
    { const { N, P } = this.priechody(); this.prie = P; this.panely.kresli(N); } this.vsS = S; this.autaKStanici(S, den);
  }

  /** na nástupišti sa čaká len na osobný vlak, ktorý práve prichádza alebo stojí (vlakDo z main.js); inak sú ľudia pred stanicou. Bez vlakDo (editor) sa čaká stále */
  podlaVlaku(i) { return this.vlakDo ? this.vlakDo(i) : 1; }
  /** miesta pred stanicou: pri stene budovy na strane od koľají, nie na nástupišti, na ceste ani v dome; [x, z, stena x, stena z] */
  predStanicou(i) {
    const b = this.world.buildings.filter((q) => q.st === i && q.pts && q.pts.length > 2).sort((p, q) => q.r - p.r)[0]; if (!b) return []; const K = this.chodci.lines, k = K.length + ':' + this.world.buildings.length + ':' + this.world.platforms.length, X = this.pm || (this.pm = new Map()), m = X.get(i); if (m && m.k === k) return m.M;
    // rozhoduje len blízke okolie budovy: keď pribudne cesta alebo dom inde, výsledok platí ďalej
    const o0 = b.r + 12, Kb = K.filter((l) => l.ul && l.f.x1 > b.c[0] - o0 && l.f.x0 < b.c[0] + o0 && l.f.z1 > b.c[1] - o0 && l.f.z0 < b.c[1] + o0), Bb = this.world.buildings.filter((q) => q.pts && Math.hypot(q.c[0] - b.c[0], q.c[1] - b.c[1]) < q.r + o0), Pb = this.world.platforms.filter((p) => p.rows.length > 1 && p.rows.some((r, j) => { const s = p.rows[Math.max(0, j - 1)], dx = r[0] - s[0], dz = r[1] - s[1], u = Math.max(0, Math.min(1, ((b.c[0] - s[0]) * dx + (b.c[1] - s[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(s[0] + dx * u - b.c[0], s[1] + dz * u - b.c[1]) < o0 + 12; })), bl = Kb.length + ':' + Bb.length + ':' + Pb.length; if (m && m.b === b && m.bl === bl) { m.k = k; return m.M; }
    const dnu = (P, x, z) => { let c = false; for (let a = 0, d = P.length - 1; a < P.length; d = a++) if ((P[a][1] > z) !== (P[d][1] > z) && x < (P[d][0] - P[a][0]) * (z - P[a][1]) / (P[d][1] - P[a][1]) + P[a][0]) c = !c; return c; }, cesta = (x, z) => Kb.some((l) => l.g.some((_, q) => { if (q < 2 || q % 2) return false; const ax = l.g[q - 2], az = l.g[q - 1], dx = l.g[q] - ax, dz = l.g[q + 1] - az, u = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(ax + dx * u - x, az + dz * u - z) < l.ul + 0.4; }));
    let bez = false; const zle = (x, z) => { const d = this.world.domMapa(x, z, 0.5); if (d === null) bez = true; return d || Bb.some((q) => Math.hypot(q.c[0] - x, q.c[1] - z) < q.r + 2 && dnu(q.pts, x, z)) || cesta(x, z) || Pb.some((p) => this.naPerone(p, x, z, 1.2)); }, M = [];
    b.pts.forEach((A, j) => { const B = b.pts[(j + 1) % b.pts.length], l = Math.hypot(B[0] - A[0], B[1] - A[1]); if (l < 2) return; let nx = (B[1] - A[1]) / l, nz = -(B[0] - A[0]) / l; if (dnu(b.pts, (A[0] + B[0]) / 2 + nx * 0.4, (A[1] + B[1]) / 2 + nz * 0.4)) { nx = -nx; nz = -nz; } for (let s = 1; s < l; s += 1.9) { const wx = A[0] + (B[0] - A[0]) * s / l, wz = A[1] + (B[1] - A[1]) * s / l; for (const o of [1.3, 2.9]) { const x = wx + nx * o, z = wz + nz * o, d = this.net.near(x, z, 40); if (d < 7 || zle(x, z)) break; const y = this.zem(x, z, 0); if (Math.abs(y - this.zem(wx + nx * 0.4, wz + nz * 0.4, 0)) > 0.5) break; M.push([x, z, wx, wz, d]); } } });
    const D = M.reduce((a, q) => Math.max(a, q[4]), 0), N = M.filter((q) => q[4] > D * 0.75); if (!bez) X.set(i, { k, b, bl, M: N }); return N;
  }
  /** autá, ktoré pred stanicou vyložia človeka: miesto pri ceste, odkiaľ sa dá prejsť k budove bez koľají a domov */
  autaKStanici(S, den) {
    const A = this.chodci.cars; if (!A || !A.predStanice || !this.vlakDo) return; const Q = []; for (const [i, vs] of S) { const M = this.predStanicou(i); if (!M.length) continue; const m = M[M.length >> 1]; Q.push({ st: i, x: m[0], z: m[1], ok: (b) => { b.vs = vs; b.m = M.reduce((a, k) => (Math.hypot(k[0] - b.x, k[1] - b.z) < Math.hypot(a[0] - b.x, a[1] - b.z) ? k : a)); const d = Math.hypot(b.m[0] - b.x, b.m[1] - b.z), n = Math.ceil(d / 1.2); for (let j = 0; j <= n; j++) { const x = b.x + (b.m[0] - b.x) * j / n, z = b.z + (b.m[1] - b.z) * j / n; if (this.net.near(x, z, 4) < 3.5 || (j < n && this.world.domMapa(x, z, 0.4))) return false; } return true; } }); }
    A.predStanice(Q); for (const b of A.VY || []) b.chce = den > 0.3 && this.L.length < this.max - 6 && this.L.filter((q) => q.auto && q.p.st === b.st).length < 2;
  }
  /** dá sa z bodu a do b prejsť rovno, bez koľají a domov? */
  priama(ax, az, bx, bz) { const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / 1.2); for (let j = 0; j <= n; j++) { const x = ax + (bx - ax) * j / n, z = az + (bz - az) * j / n; if (this.net.near(x, z, 4) < 3.5 || (j < n && this.world.domMapa(x, z, 0.4))) return false; } return true; }
  /** miesto pred stanicou, kam sa z bodu dá prejsť: { vs, m } */
  kStanici(x, z) { for (const [i, vs] of this.vsS || []) { const s = this.net.stations[i]; if (Math.hypot(s.x - x, s.z - z) > 260) continue; const M = this.predStanicou(i).slice().sort((a, b) => Math.hypot(a[0] - x, a[1] - z) - Math.hypot(b[0] - x, b[1] - z)); for (const m of M.slice(0, 4)) if (Math.hypot(m[0] - x, m[1] - z) < 130 && this.priama(x, z, m[0], m[1])) return { vs, m }; } return null; }
  /** človek vystúpil z auta alebo autobusu a ide k stanici */
  zVozidla(x, z, h) { if (this.on === false || this.L.length > this.N - 5) return false; const k = this.kStanici(x, z); if (!k) return false; const q = this.novy(k.vs[0], 1, 0, 'predide', cislo(h, 71)); q.pm = k.m; q.auto = 1; q.x = x; q.z = z; q.y = this.zem(x, z, q.y); q.f = 0; return true; }
  /** človek vyjde zo stanice a ide k vozidlu; keď príde, zavolá sa hot */
  kVozidlu(x, z, h, hot) { if (this.on === false || this.L.length > this.N - 5) return false; const k = this.kStanici(x, z); if (!k) return false; const q = this.novy(k.vs[0], 1, 0, 'kvozidlu', cislo(h, 72)), m = k.m; q.pm = [x, z, m[2], m[3]]; q.x = m[2]; q.z = m[3]; q.y = this.zem(q.x, q.z, q.y); q.hot = hot; return true; }
  /** kto prišiel vlakom, ide niekedy ďalej autobusom */
  naBus(q) {
    if (nah(q.h, 61) > 0.3) return false; const A = this.chodci.cars; if (!A || !A.Z) return false; let b = null, D = 110; for (const z of A.Z) { const d = Math.hypot(z.x - q.x, z.z - q.z); if (d < D) { D = d; b = z; } } if (!b || this.chodci.L.filter((k) => k.zas === b.id).length > 6) return false;
    const c = this.vzhlad(q.h); return this.kVozidlu(b.x, b.z, q.h, () => { this.chodci.L.push({ ...c, h: q.h, zas: b.id, ...this.chodci.priZastavke(b, q.h), r: 1.2, v: 0, w: 0, f: 0, s: 0 }); });
  }
  zAut() { const A = this.chodci.cars; for (const b of (A && A.VY) || []) while (b.von > 0) { b.von--; if (this.L.length > this.N - 5) continue; const q = this.novy(b.vs[0], 1, 0, 'predide'); q.pm = b.m; q.auto = 1; q.x = b.x; q.z = b.z; q.y = this.zem(b.x, b.z, q.y); q.f = 0; } }
  /** kto dobieha na stojaci vlak a kto prišiel neskoro: zoberie najbližšie otvorené dvere */
  dobehni() {
    for (const [id, z] of this.vl) { if (!z.D || !z.D.length) continue;
      if (z.dob && this.t > z.dob) { z.dob = 0; const od = (k) => Math.abs(this.vchod(k.p).u - k.u), d = z.D.reduce((a, k) => (od(k) < od(a) ? k : a)), V = this.vchod(d.p); if (od(d) < 110 && this.L.length < this.N - 5) { const q = this.novy(d.p, V.u, V.o, 'prichod', cislo(z.kl, 501)); q.bezi = id; q.r = 2.9 + this.nq(q) * 0.5; q.fl &= ~2; q.typ = q.typ === 3 ? 3 : 0; q.cu = d.u; q.co = 0; if (V.cesta) { q.stav = 'prichadza'; q.V = V; q.cesta = [...V.cesta].reverse(); q.ci = 1; [q.x, q.z] = q.cesta[0]; q.y = this.schody(q); } } }
      for (const q of this.L) { if (q.ine || q.host || q.caka || (q.stav !== 'stoji' && !(q.stav === 'prichod' && q.bezi === id))) continue; if (q.ine === undefined && !q.bezi && z.D.some((d) => d.p === q.p)) { q.ine = this.nq(q) < 0.12 ? 1 : 0; if (q.ine) continue; } /* niekto len čaká na príchod */ let b = null, m = 70; for (const d of z.D) if (d.p === q.p) { const e = Math.abs(d.u - q.u) + d.rad.length * 4; if (e < m) { m = e; b = d; } } if (b) { q.stav = 'kdveram'; q.d = b; q.c = 0; b.rad.push(q); } } }
  }
  /** vystupujúceho niekto čaká: podíde k nemu, zvítajú sa a odídu spolu */
  privitaj(q) {
    if (this.nq(q) > 0.8) return; const w = this.L.find((k) => k.ine && !k.host && k.stav === 'stoji' && k.p === q.p && Math.abs(k.u - q.u) < 45); if (!w) return; const L = this.os(q.p).L, s = w.u > q.u ? 1 : -1; q.stav = w.stav = 'vitanie'; w.ine = 0; q.par = w; w.par = q; q.cu = Math.max(2, Math.min(L - 2, q.u + s * 2.5)); q.co = Math.sign(w.o || 1) * Math.max(0, this.os(q.p).W / 2 - 1); w.ide = 1; q.ide = 0; q.tv = w.tv = 0; q.tc = w.tc = 45;
  }
  /** kto na vlak nečaká na peróne, stojí pred stanicou; keď vlak prichádza, vojdú dnu a na perón vyjdú z budovy */
  predBudovou(i, vs, chce, prve) {
    if (this.prsi) { chce = Math.ceil(chce / 2); for (const q of this.L) if (q.p.st === i && q.stav === 'pred' && !q.dz) { q.stav = 'vchadza'; q.c = this.nq(q) * 3; } } // v daždi vonku ostane len ten, kto má dáždnik
    const je = this.L.filter((q) => q.p.st === i && (q.stav === 'pred' || q.stav === 'predide')); if (je.length > chce) { je.slice(0, chce ? je.length - chce : je.length).forEach((q, k) => { q.stav = 'vchadza'; q.c = k * 0.8 + this.nq(q); }); return; } if (je.length >= chce || this.L.length >= this.max) return;
    const Bi = (this.bi && this.bi.get(i) || { L: [] }).L.concat(this.lavStanica && this.lavStanica.get(i) || [], this.okolie ? this.okolie.drobne(i).prek : []), M = this.predStanicou(i).filter((m) => !Bi.some((b) => Math.hypot(b.x - m[0], b.z - m[1]) < 1.1) && !this.L.some((q) => q.pm && Math.hypot(q.pm[0] - m[0], q.pm[1] - m[1]) < 0.9)); for (let n = je.length; n < (prve ? chce : je.length + 1) && M.length; n++) { const hs = cislo(this.klStanice(i), 77, n, Math.floor((this.chodci.plan.cas() + n * 97) / 900)), m = M.splice(nah(hs, 8) * M.length | 0, 1)[0], q = this.novy(vs[0], 1, 0, prve ? 'pred' : 'predide', hs); q.pm = m; if (this.prsi) { q.dz = true; q.fl &= ~2; } [q.x, q.z] = prve ? m : [m[2], m[3]]; q.y = this.zem(q.x, q.z, q.y); }
  }
  /** odložené bicykle pri stene stanice; koľko ich je, záleží od hodiny a ročného obdobia, všetci vidia tie isté */
  bicykle(hod) {
    const Z = chlad(), V = this.bi || (this.bi = new Map()), T = Math.floor(this.chodci.plan.cas() / 1800); for (const i of V.keys()) if (!this.st.has(i)) V.delete(i);
    for (const i of this.st.keys()) { const M = this.predStanicou(i), b = V.get(i), sj = this.okolie && this.okolie.drobne(i).stojan; if (!M.length || (b && b.M === M && b.T === T && b.sj === sj)) continue; const h = cislo(this.klStanice(i), 88), L = [], S = M.filter((m) => Math.hypot(m[0] - m[2], m[1] - m[3]) < 1.8); V.set(i, { M, T, L, sj }); if (S.length < 5 && !sj) continue;
      const a = sj ? [sj.x, sj.z] : S[nah(h, 1) < 0.5 ? 0 : S.length - 1], nx = sj ? sj.v[0] : (a[0] - a[2]) / 1.3, nz = sj ? sj.v[1] : (a[1] - a[3]) / 1.3, n = sj ? sj.n * 2 : 3 + nah(h, 2) * 5 | 0, /* pri stojane po dva bicykle na jeden oblúk */ vh = (Z > 0.8 ? 0.25 : Z > 0.2 ? 0.65 : 0.85) * (hod > 5.5 && hod < 20 ? 1 : 0.35); for (let j = 0; j < n; j++) { if (nah(h, j, T) > vh) continue; const o = sj ? ((j >> 1) - (sj.n - 1) / 2) * 0.8 + (j % 2 ? 0.2 : -0.2) : (j - n / 2) * 0.55, x = a[0] - nz * o - nx * 0.25, z = a[1] + nx * o - nz * 0.25; if (this.world.domMapa(x, z, 0.3) || this.net.near(x, z, 4) < 3.5) continue; L.push({ k: 16, x, z, y: this.zem(x, z, 0) - 0.02, a: Math.atan2(nx, nz) + (nah(h, j, 5) - 0.5) * 0.16, p: 0, r: 0.07, c: BICYKLE[nah(h, j, 6) * BICYKLE.length | 0], ro: nah(h, j, 7) * 9, off: true }); } }
    const o = []; for (const b of V.values()) o.push(...b.L); return o;
  }
  /** vzdialenosť bodu od hlavnej budovy stanice */
  kBudove(st, x, z) { const s = this.net.stations[st], b = this.world.buildings.filter((q) => q.st === st).sort((p, q) => q.r - p.r)[0]; return b ? Math.hypot(b.c[0] - x, b.c[1] - z) : Math.hypot(s.x - x, s.z - z); }
  /** dvere vlaku, ktoré sú pri nástupišti */
  dvere(V) {
    const D = [], v = new THREE.Vector3(); for (const w of V.prevoz()) { w.G.updateMatrixWorld(true); const sch = w.sirka || SCH; for (const s of [-1, 1]) for (const z of new Set(w.dvere || [-DV, DV])) { v.set(s * (sch + 0.75), 0, z).applyMatrix4(w.G.matrixWorld); for (const p of this.world.platforms) { const q = p.rows[p.rows.length >> 1]; if (Math.abs(q[0] - v.x) + Math.abs(q[1] - v.z) > this.os(p).L + 60) continue; const n = this.naPerone(p, v.x, v.z, 0.9); if (!n || Math.abs(this.miesto(p, n[0], 0).y - w.G.position.y) > 1.2) continue; const sg = Math.sign(n[1]) || 1, h = Math.max(0, n[2] / 2 - 0.45); D.push({ w, s, z, sch, F: w.F || F, p, u: n[0], o: Math.abs(n[1]) > h ? sg * h : n[1], sg, rad: [], volne: 0, von: 0, tv: 0, vsetci: 0 }); break; } } } return D;
  }
  /** bod vo dverách vo svete: k = 0 na nástupišti, 1 vo vozni */
  prah(d, k, c) { const v = this._v || (this._v = new THREE.Vector3()), a = this.miesto(d.p, d.u, d.o, this._q || (this._q = {})); v.set(d.s * 0.85, d.F, d.z).applyMatrix4(d.w.G.matrixWorld); c.x = a.x + (v.x - a.x) * k; c.z = a.z + (v.z - a.z) * k; c.y = a.y + (v.y - a.y) * Math.min(1, Math.max(0, k * 1.5 - 0.15)); }

  vlaky(T, c, dt) { // T = [{ id, v, V }]; bez v sa rýchlosť zmeria z polohy
    const je = new Set(); for (let { id, v, V } of T) { const W = V.prevoz(); if (!W.length) continue; const g = W[W.length >> 1].G.position; if (Math.hypot(g.x - c.x, g.z - c.z) > DOSAH + 200) continue; if (v === undefined) { const l = V.lp; v = l && dt > 0 ? Math.hypot(g.x - l[0], g.z - l[1]) / dt : 9; V.lp = [g.x, g.z]; V.lv = v = (V.lv ?? v) * 0.85 + v * 0.15; } je.add(id); let z = this.vl.get(id); const w0 = W[0].G.position; if (z && (z.V !== V || z.voz !== V.voz || Math.hypot(w0.x - z.x, w0.z - z.z) > 2)) { this.odchod(id, z); z = null; } /* iná súprava alebo vlak preložený inam: staré dvere nesmú ostať */ const stoji = Math.abs(v) < 0.12;
      if (!stoji) { if (z) this.odchod(id, z); continue; } if (!z) { this.vl.set(id, (z = { t: this.t, V, voz: V.voz, x: w0.x, z: w0.z, D: null })); } if (z.D || this.t - z.t < 1.2) continue;
      z.D = this.dvere(V); if (!z.D.length) continue; if (this.obsluzeny(id, z.D[0].p.st, V) || !z.D.some((d) => Math.abs(d.u - this.vchod(d.p).u) < 110)) { z.D = []; continue; } // už mal odchod, alebo stojí mimo stanice
      { const kol = (s) => { const P = new Set(z.D.filter((d) => d.s === s).map((d) => d.p)); return P.size ? this.L.filter((q) => P.has(q.p) && !q.pm).length + [...P].reduce((a, p) => Math.max(a, this.os(p).W), 0) : -1; }, kd = (s) => { const d = z.D.find((q) => q.s === s); if (!d) return -1e6; const m = this.miesto(d.p, d.u, d.o, {}); return kol(s) - this.kBudove(d.p.st, m.x, m.z) * 25; }, s = kd(1) >= kd(-1) ? 1 : -1; /* najprv strana k budove */ z.D = z.D.filter((d) => d.s === s); } // otvorí sa len jedna strana
      const P = new Set(z.D.map((d) => d.p)), hal = this.net.stations[z.D[0].p.st].halt; z.kl = cislo(this.klStanice(z.D[0].p.st), this.klVlaku(id)); z.D.forEach((d, j) => { d.kl = cislo(z.kl, j); d.von = nah(d.kl, 1) < (hal ? 0.3 : 0.6) ? 1 + (nah(d.kl, 2) * (hal ? 2 : 3.6) | 0) : 0; if (this.vozen) d.von = Math.max(d.von, this.vozen.cakaju(d.w, d.z)); /* kto stojí pri dverách, vystúpi */ });
      Vylet.zastavka(z.D); Vylet.kDveram(this.L, z.D); Oslava.kDveram(this.L, z.D);
      for (const q of this.L) if (P.has(q.p) && !q.caka && (q.stav === 'stoji' || q.stav === 'prichod') && !q.host && nah(q.h, z.kl, 3) < 0.88) { let b = null, m = 1e9; for (const d of z.D) if (d.p === q.p) { const e = Math.abs(d.u - q.u) + d.rad.length * 5; if (e < m) { m = e; b = d; } } if (b && m < 160) { q.ine = 0; q.stav = 'kdveram'; q.d = b; q.c = this.nq(q) * 2.5; b.rad.push(q); } }
      for (const q of this.L) if (P.has(q.p) && (q.stav === 'stoji' || q.stav === 'prichod')) q.ine = 1; /* títo na niekoho čakajú */ if (nah(z.kl, 5) < 0.4) { z.dob = this.t + 5 + nah(z.kl, 6) * 12; } }
    if ((this.tD = (this.tD || 0) - dt) <= 0) { this.tD = 0.7; this.dobehni(); }
    for (const [id, z] of this.vl) if (!je.has(id)) this.odchod(id, z);
  }
  /** je po nástupe a výstupe? */
  /** kto ešte dobieha na vlak */
  bezci(id) { return this.L.filter((q) => q.bezi === id && q.stav !== 'dnu'); }
  /** vlak na oneskorencov nepočká: spomalia a ostanú na nástupišti */
  nechaj(id) { const z = this.vl.get(id); if (z) z.dob = 0; for (const q of this.bezci(id)) { q.bezi = 0; q.r = 1.1; q.nesti = 1; q.ine = 1; if (q.d) { q.d.rad = q.d.rad.filter((x) => x !== q); q.d = null; if (q.stav === 'kdveram' || q.stav === 'rad') { q.stav = 'prichod'; [q.cu, q.co] = this.cakaj(q.p, () => this.nq(q)); } } } }
  hotovo(id) { const z = this.vl.get(id); return !!z && !!z.D && !z.D.some((d) => d.von || d.rad.some((q) => Math.abs(q.u - d.u) < 40)) && !this.L.some((q) => q.d && z.D.includes(q.d) && (q.stav === 'dnu' || q.stav === 'vystup')); }
  /** vlak, ktorý už v tejto stanici dostal odchod, sa znova neotvára, ani keď ešte pri nástupišti zastane; platí, kým neodíde ďalej alebo sa nezmení súprava */
  obsluzeny(id, st, V) { const o = this.ob.get(id); if (!o) return false; const s = this.net.stations[o.st], W = V ? V.prevoz() : [], g = W.length ? W[0].G.position : null; if ((V && o.voz !== V.voz) || (g && Math.hypot(g.x - s.x, g.z - s.z) > 1200)) { this.ob.delete(id); return false; } return o.st === st; }
  /** dvere sa zatvoria ešte pred odchodom, kto nestihol, ostane */
  zatvor(id) { const z = this.vl.get(id); if (!z) return; if (z.D && z.D.length) this.ob.set(id, { st: z.D[0].p.st, voz: z.V.voz }); this.odchod(id, z); z.D = []; this.vl.set(id, z); }
  odchod(id, z) { this.vl.delete(id); const Pn = new Set((z.D || []).map((d) => d.p)); for (const q of this.L) { if (Pn.has(q.p)) q.ine = undefined; if (q.bezi === id && q.stav !== 'dnu') { q.bezi = 0; q.r = 1.1; q.nesti = 1; } } for (const d of z.D || []) for (const q of d.rad) if (q.stav === 'kdveram' || q.stav === 'rad') { q.stav = 'prichod'; q.d = null; [q.cu, q.co] = this.cakaj(q.p, () => this.nq(q)); } for (const q of this.L) if ((q.stav === 'dnu' || q.stav === 'vystup') && (z.D || []).includes(q.d)) { if (q.k > 0.35) q.koniec = 1; /* je už alebo ešte vo vozni, odíde s ním */ else { const V = this.vchod(q.p), von = q.stav === 'vystup'; q.stav = von ? 'prec' : 'prichod'; q.u = q.d.u; q.o = q.d.o; q.d = null; [q.cu, q.co] = von ? [V.u, V.o] : this.cakaj(q.p, () => this.nq(q)); this.miesto(q.p, q.u, q.o, q); } } }

  /** nastúpil (1) alebo vystúpil (−1); vo vozni, v ktorom je hráč, to dohrá vovlaku.js */
  vymena(w, k, d, q) { if (k > 0 && q.sk === 'vylet') Vylet.dnu(w, q, d.z); if (!this.vozen) return obsad(w, k); if (k > 0) this.vozen.nastupil(w, d.z, q); else this.vozen.vystupil(w, d.z, q); }
  /** krok k bodu u, o; pozdĺž ide bokom od lámp a lavičiek; vráti true, keď dôjde */
  chod(q, u, o, dt) {
    const du = u - q.u, W = this.os(q.p).W, pruh = Math.max(0.1, W / 2 - 0.75), co = Math.abs(du) > 2.2 && W > 2.2 ? (o || q.o || 1) > 0 ? pruh : -pruh : o, od = co - q.o, D = Math.hypot(du, od); if (Math.abs(du) < 0.12 && Math.abs(o - q.o) < 0.12) { q.v = 0; return true; }
    const s = Math.min(q.r * dt, D), k = D > 1e-3 ? 1 / D : 0; let a = du * k, b = od * k; if (Math.abs(du) > 2.2) { b = Math.max(-0.5, Math.min(0.5, od)); a = Math.sign(du) * Math.sqrt(1 - b * b); } const x = q.x, z = q.z; q.u += a * s; q.o += b * s; this.miesto(q.p, q.u, q.o, q); if (s > 1e-5) this.natoc(q, Math.atan2(-(q.x - x), -(q.z - z)), dt * 7); q.v = q.r; return false;
  }
  natoc(q, a, k) { let d = a - q.a; while (d > Math.PI) d -= 6.283185; while (d < -Math.PI) d += 6.283185; q.a += d * Math.min(1, k); }

  /** každý snímok; vlaky = [{ id, v, V }], hod = hodina */
  update(c, vlaky, dt, hod = 12) {
    if (this.on === false) return; dt = Math.min(dt, 0.1); this.t += dt; if (this.gen !== this.net.gen) { this.gen = this.net.gen; this.reset(); } if ((this.tS -= dt) <= 0) { this.tS = 4; this.stanice(c, hod); } this.zAut(); this.T = vlaky; this.vlaky(vlaky || [], c, dt);
    for (const z of this.vl.values()) for (const d of z.D || []) { if (!z.L) d.tv += dt; if (d.von && this.t > d.volne && this.L.length < this.N - 5) { d.von--; d.volne = this.t + 1.3 + nah(d.kl, d.von, 7) * 0.8; const q = this.novy(d.p, d.u, d.o, 'vystup', cislo(d.kl, d.von, 8)), vy = d.vyl ? Vylet.von(d) : -1; if (vy >= 0) this.clenSkupinky(q, { typ: 'vylet', k: vy }); q.d = d; q.k = 1; this.prah(d, 1, q); this.vymena(d.w, -1, d, q); } }
    const nove = [], dt0 = dt; for (const q of this.L) {
      dt = dt0 + (q.nt || 0); q.nt = 0; if (dt < 0.06 && (q.stav === 'stoji' || q.stav === 'pred' || q.stav === 'prichod' || q.stav === 'odchadza' || q.stav === 'prichadza') && Math.abs(q.x - c.x) + Math.abs(q.z - c.z) > 250) { q.nt = dt; continue; } // ďaleký cestujúci sa počíta asi 15-krát za sekundu, naraz za celý uplynutý čas; nastupovanie a vystupovanie vždy
      const x = q.x, z = q.z; q.v = 0; const H = this.pesi, dh = H ? Math.hypot(H.x - x, H.z - z) : 99; if (q.hov > 0 && q.stav !== 'dnu' && q.stav !== 'vystup' && q.stav !== 'kdveram' && q.stav !== 'rad') { q.hov -= dt; this.natoc(q, Math.atan2(-(q.hx.x - x), -(q.hx.z - z)), dt * 6); q.w = (q.w || 0) * Math.max(0, 1 - dt * 8); continue; }
      if (q.stav === 'stoji' && dh < 0.75) { const n = this.naPerone(q.p, H.x, H.z, 1); /* hráčovi uhne o krok pozdĺž nástupišťa */ if (n) { const L = this.os(q.p).L, k = q.u >= n[0] ? 1 : -1, u = q.u + k * dt * 1.2; q.u = u < 1.5 || u > L - 1.5 ? q.u - k * dt * 1.2 : u; this.miesto(q.p, q.u, q.o, q); q.v = 1; } }
      if (q.caka && q.stav === 'stoji' && (q.caka -= dt) <= 0) { const V = this.vchod(q.p); if (this.zatarasena(V)) q.caka = 5 + this.nq(q) * 4; else { q.caka = 0; q.stav = 'prec'; q.cu = V.u; q.co = V.o; } }
      if (q.stav === 'stoji') { if ((q.t -= dt) < 0) { q.t = 4 + this.nq(q) * 14; if (q.dom === undefined) q.dom = q.u; if (this.nq(q) < 0.3 && !(this.prsi && q.p.kryte)) { const L = this.os(q.p).L; q.stav = 'prichod'; q.cu = Math.max(1.5, Math.min(L - 1.5, q.dom + (this.nq(q) - 0.5) * 12)); /* prechádza sa okolo svojho miesta */ q.co = q.o; } else q.ca = this.nq(q) < 0.7 ? this.kKolaji(q) : q.a + (this.nq(q) - 0.5) * 2.4; } if (q.ca !== undefined) this.natoc(q, q.ca, dt * 2); }
      else if (q.pm) { // pred stanicou
        if (q.stav === 'pred') { if ((q.t -= dt) < 0) { q.t = 5 + this.nq(q) * 15; q.ca = Math.atan2(-(q.pm[0] - q.pm[2]), -(q.pm[1] - q.pm[3])) + (this.nq(q) - 0.5) * 3; } if (q.ca !== undefined) this.natoc(q, q.ca, dt * 2); }
        else if (q.c > 0) q.c -= dt; else { const [X, Z] = q.stav === 'predide' || q.stav === 'kvozidlu' ? q.pm : [q.pm[2], q.pm[3]], dx = X - q.x, dz = Z - q.z, d = Math.hypot(dx, dz), s = Math.min(q.r * dt, d); if (d < (q.stav === 'kvozidlu' ? 0.9 : 0.1)) { if (q.hot) { q.hot(); q.hot = null; } if (q.stav === 'predide') { q.stav = 'pred'; q.t = 2; } else q.koniec = 1; } else { q.x += dx / d * s; q.z += dz / d * s; q.v = q.r; this.natoc(q, Math.atan2(-dx, -dz), dt * 6); q.y += (this.zem(q.x, q.z, q.y) - q.y) * Math.min(1, dt * 9); } }
      }
      else if (q.stav === 'prichod') { if (this.chod(q, q.cu, q.co, dt)) { q.stav = 'stoji'; q.t = 3 + this.nq(q) * 10; } }
      else if (q.stav === 'kdveram' || q.stav === 'rad') { if (q.c > 0) { q.c -= dt; } else { const d = q.d, i = d.rad.indexOf(q), od = 0.55 + i * 0.62, bok = (i % 2 ? 1 : -1) * (i ? 0.55 : d.von ? 0.8 : 0); // rad vedľa dverí, najprv vystupujúci
        const W = this.os(q.p).W / 2 - 0.3, o = d.o - d.sg * od; if (this.chod(q, d.u + bok, Math.max(-W, Math.min(W, o)), dt)) { q.stav = 'rad'; this.prah(d, 1, this._w || (this._w = {})); this.natoc(q, Math.atan2(-(this._w.x - q.x), -(this._w.z - q.z)), dt * 5); if (i === 0 && !d.von && this.t > d.volne) { q.stav = 'dnu'; q.k = 0; d.rad.shift(); d.volne = this.t + 1.5; q.sx = q.x; q.sz = q.z; } } } }
      else if (q.stav === 'dnu' || q.stav === 'vystup') { const s = q.stav === 'dnu' ? 1 : -1, W = q.d.w.G.position; if (q.wx === undefined || q.wd !== q.d) { q.wx = W.x; q.wz = W.z; q.wd = q.d; } if (!q.d.w.G.parent || Math.hypot(W.x - q.wx, W.z - q.wz) > 0.4) { q.koniec = 1; continue; } /* vozeň odišiel alebo zmizol, nikto po ňom nesmie visieť vo vzduchu */ q.k += s * dt * 0.62; this.prah(q.d, Math.max(0, Math.min(1, q.k)), q); if (s > 0 && q.k < 0.3) { const e = 1 - q.k / 0.3; q.x += (q.sx - q.x) * e; q.z += (q.sz - q.z) * e; } if (Math.hypot(q.x - x, q.z - z) > 1e-4) this.natoc(q, Math.atan2(-(q.x - x), -(q.z - z)), dt * 9); q.v = 1; if (q.k >= 1 && s > 0) { q.koniec = 1; this.vymena(q.d.w, 1, q.d, q); } if (q.k <= 0 && s < 0) { const V = this.vchod(q.p); q.stav = 'prec'; q.u = q.d.u; q.o = q.d.o; q.cu = V.u + (this.nq(q) - 0.5) * 1.2; q.co = V.o; q.d = null; this.privitaj(q); } }
      else if (q.stav === 'vitanie') { const w = q.par; if (!w || w.stav !== 'vitanie' || (q.tc -= dt) < 0) { const V = this.vchod(q.p); q.stav = 'prec'; q.par = null; q.cu = V.u; q.co = V.o; } else { const ok = this.chod(q, q.ide ? w.cu + (q.u > w.cu ? 0.7 : -0.7) : q.cu, q.ide ? w.co : q.co, dt); if (ok) { this.natoc(q, Math.atan2(-(w.x - q.x), -(w.z - q.z)), dt * 5); if (q.ide && Math.abs(w.u - w.cu) < 0.3 && (q.tv += dt) > 3.5) { const V = this.vchod(q.p); w.r = q.r = Math.min(q.r, w.r); for (const k of [q, w]) { k.stav = 'prec'; k.cu = V.u + (k === q ? 0.7 : 0); k.co = V.o; k.par = null; } } } } }
      else if (q.stav === 'prec') { if (this.chod(q, q.cu, q.co, dt)) { const V = this.vchod(q.p); if (V.cesta && Math.abs(q.u - V.u) > 1.5) { q.cu = V.u; q.co = V.o; } /* cesta sa medzitým zmenila: najprv po nástupišti k nej */ else if (V.cesta && this.zatarasena(V)) this.pocka(q); else if (V.cesta) { q.stav = 'odchadza'; q.V = V; q.cesta = V.cesta; q.ci = 0; } else q.koniec = 1; } }
      else if (q.stav === 'odchadza') { if (this.poCeste(q, dt)) { q.koniec = 1; nove.push(q); } }
      else if (q.stav === 'prichadza') { if (this.poCeste(q, dt)) { const n = this.naPerone(q.p, q.x, q.z, 1); if (n) { q.u = n[0]; q.o = n[1]; } q.stav = 'prichod'; } }
      q.w = (q.w || 0) + ((q.v > 0 ? 1 : 0) - (q.w || 0)) * Math.min(1, dt * 8); q.f += dt * q.v * 4.9;
    }
    dt = dt0; this.L = this.L.filter((q) => !q.koniec); for (const q of nove) this.naBus(q); this.chodci.max = Math.round(this.max / 3); this.chodci.pesi = this.pesi; this.chodci.update(c, dt, hod, this.prsi); this.naCeste = this.L.filter((q) => q.stav === 'odchadza' || q.stav === 'prichadza' || q.pm).concat(this.chodci.L); this.kresli(c);
  }
  kresli(c) {
    const ox = Math.round(c.x / 200) * 200, oz = Math.round(c.z / 200) * 200, zima = chlad(), oko = this.oko || c, bl = this.max > 110 ? 36 : 18; let n = 0; for (const q of this.S) q.n = 0;
    for (const q of this.L.concat(this.chodci.L, this.chodci.cars && this.chodci.cars.jazdci || [], this.doma || [])) {
      if (n >= this.N) break; if (q.skry) continue; const { A, n: i } = this.S[Math.hypot(q.x - oko.x, q.z - oko.z) < bl && this.S[0].n < 32 ? 0 : 1]; this.S[A === this.S[0].A ? 0 : 1].n++; n++; if (q.dz === undefined) q.dz = this.nq(q) < 0.65 && !(q.fl & 2) && !(q.typ === 1 || q.typ === 2 || q.typ === 4); if (!q.iv || q.ivz !== zima) { q.iv = podoba(q, zima); q.ivz = zima; if (q.iv[4] < 1) { if (q.c3[0] > 0.2) q.c3 = V_[q.fl & 1 ? 3 : 1]; if (!(q.fl & 2) && !q.hra && nah(q.h, 721) < 0.6) q.fl |= 4; /* školák s taškou */ } if (q.typ === 1) q.c3 = V_[5]; }
      A.im.setXYZW(i, q.x - ox, q.y, q.z - oz, q.a); A.iw.setXYZW(i, q.f, q.w || 0, (q.iv[4] < 1 ? q.fl & ~2 : q.fl) + (this.prsi && q.dz ? 8 : 0), q.m * q.iv[4]); const vr = this.prsi && q.dz ? 0 : vRuke(q, q.pm || q.zas || q.l); if (vr && q.vt !== undefined && !(q.w > 0.3)) q.f += Math.min(0.2, this.t - q.vt); q.vt = this.t; /* v stoji občas zdvihne ruku k ústam */ A.iv.setXYZW(i, q.iv[0], q.iv[1], vr ? q.iv[2] % 4 + 4 * vr : q.iv[2], q.iv[3]); A.c0.setXYZ(i, ...q.c0); A.c1.setXYZ(i, ...q.c1); A.c2.setXYZ(i, ...q.c2); A.c3.setXYZ(i, ...q.c3);
    }
    for (const q of this.S) { q.g.instanceCount = q.n; if (q.n) for (const a of Object.values(q.A)) a.needsUpdate = true; q.o.position.set(ox, 0, oz); q.o.visible = q.n > 0 && this.on !== false; }
    const M = this._m || (this._m = new THREE.Matrix4()), Q = this._k || (this._k = new THREE.Matrix4()); let k = 0; for (const D of [this.navyse || [], ...[...this.vl.values()].map((z) => z.D || [])]) for (const d of D) { if (k >= 160) break; if (this.dvereV && this.dvereV.stanica(d)) continue; /* vozeň má skutočné dvere */ const o = Math.min(1, d.tv * 2.2); Q.makeRotationY(d.s > 0 ? 0 : Math.PI).scale(new THREE.Vector3(Math.max(0.05, o), 1, 1)).setPosition(d.s * d.sch, d.F - 0.06, d.z); this.dv.setMatrixAt(k++, M.multiplyMatrices(d.w.G.matrixWorld, Q)); } this.dv.count = k; this.dv.instanceMatrix.needsUpdate = true;
  }
}
