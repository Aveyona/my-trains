// Život pri domoch a v okolí staníc: deti na detskom ihrisku, partia s loptou na športovisku, ľudia na lavičkách, práca v záhrade a na poli, susedia pri reči, v zime odhŕňanie snehu.
// Kto kde je, vychádza z miesta na mape a zo spoločného času (plan-aut.js), takže všetci hráči vidia to isté a server o tom nevie. Ľudí kreslí Cestujuci spolu s chodcami.
import * as THREE from 'three';
import { naPozemku } from './mimo-pozemkov.js';
import { Stavbar as Builder } from './build.js';
import { nah, cislo, miesto } from './plan-aut.js';
import { zostava } from './ihriska.js';
import { POC } from './rocne.js';

const DOSAH = 230, USEK = 1500, HRA = 2.2, DR = 0x8a5f38; // m, odkiaľ ich vidno; s, na ako dlho sa niečo deje; s, jedna prihrávka
const LOPTY = { 0: 1, 1: 1, 3: 2, 6: 1, 8: 2 }; // športoviská s loptou: 1 futbal, 2 hra rukami
const hl = (k) => k * k * (3 - 2 * k), mod = (a, n) => ((a % n) + n) % n;
/** ročné obdobie: 0 leto, 1 jar alebo jeseň, 2 zima */
const rok = () => { const r = POC.uRok.value; return r.x > 0.5 ? 2 : r.y > 0.5 || r.z > 0.5 ? 1 : 0; };

export class PriDomoch {
  /** h = { scene, net, land, world, ces, plan, hod() } */
  constructor(h) {
    this.h = h; this.S = new Map(); this.st = new Map(); this.t = 0; this.v = []; const b = new Builder(); b.box(0, 0.45, 0, 1.7, 0.05, 0.4, DR).box(0, 0.68, 0.21, 1.7, 0.13, 0.04, DR).box(0, 0.86, 0.23, 1.7, 0.13, 0.04, DR); for (const x of [-0.68, 0.68]) b.box(x, 0.22, 0, 0.06, 0.44, 0.38, 0x3a3f43).box(x, 0.68, 0.24, 0.05, 0.5, 0.05, 0x3a3f43);
    const siet = (g, m, n) => { const o = new THREE.InstancedMesh(g, m, n); o.count = 0; o.frustumCulled = false; o.castShadow = o.receiveShadow = true; h.scene.add(o); return o; }; this.lav = siet(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true }), 48); this.lop = siet(new THREE.IcosahedronGeometry(0.12, 1), new THREE.MeshLambertMaterial({ color: 0xf2f0ea }), 8); this.M = new THREE.Matrix4();
  }
  reset() { this.S.clear(); this.st.clear(); this.v = []; this.h.ces.doma = []; this.h.ces.lavStanica = null; this.lav.count = this.lop.count = 0; this.t = 0; }
  clovek(h, o) { const q = this.h.ces.vzhlad(h); return { ...q, fl: q.fl & 1, h, w: 0, f: nah(h, 3) * 9, dz: false, hra: 1, dieta: false, ...o }; }
  /** voľné miesto na tráve: nie voda, les, cesta, dom ani koľaj; null = krajina tu ešte nie je */
  volne(x, z, r = 1.2, pole = false) { const { land, net } = this.h, a = land.at(x, z); if (!a) return null; return a[2] < 40 && a[3] < 90 && (pole || a[1] > 100) && !land.vDome(x, z, r) && net.near(x, z, 12) > 11 && !naPozemku(net, x, z, r); }
  sneh(y) { const s = POC.uSn.value; return s.y > 0.25 && y + POC.uAlt.value > s.x + 20; }

  // ------------------------------------------------ miesta v jednom štvorci krajiny
  miesta(ch) {
    const { net, land } = this.h, o = [], D = ch.hs || [];
    if (D.length < 70) for (const d of D) {
      const S = (d.x1 - d.x0) * (d.z1 - d.z0), id = miesto(net, d.ax, d.az), u = nah(id, 171); if (S < 45 || S > 280 || u > 0.27) continue; const a0 = nah(id, 172) * 6.283; let m = null;
      for (let i = 0; i < 10 && !m; i++) { const a = a0 + i * 2.4, r = Math.max(d.x1 - d.x0, d.z1 - d.z0) / 2 + 2.2 + (i % 3), x = d.ax + Math.cos(a) * r, z = d.az + Math.sin(a) * r, v = this.volne(x, z); if (v === null) return null; if (v && land.vDome(x, z, 6)) m = { x, z, a: Math.atan2(-Math.cos(a), -Math.sin(a)) }; }
      if (m) o.push({ typ: u < 0.1 ? 'zahrada' : u < 0.17 ? 'lavicka' : u < 0.22 ? 'susedia' : 'deti', id, ...m });
    }
    for (const q of ch.ih || []) if ((q.k === 14 || LOPTY[q.k]) && Math.floor(q.x / 200) === ch.cx && Math.floor(q.z / 200) === ch.cz) o.push({ typ: q.k === 14 ? 'ihrisko' : 'lopta', id: cislo(miesto(net, q.x, q.z), q.k), x: q.x, z: q.z, q });
    for (const p of ch.po || []) { const id = cislo(miesto(net, (p.x0 + p.x1) / 2, (p.z0 + p.z1) / 2), 9); if (nah(id, 1) > 0.3) continue; for (let i = 0; i < 6; i++) { const x = p.x0 + (p.x1 - p.x0) * nah(id, 2, i), z = p.z0 + (p.z1 - p.z0) * nah(id, 3, i); if (Math.floor(x / 200) !== ch.cx || Math.floor(z / 200) !== ch.cz) continue; const v = this.volne(x, z, 6, true); if (v === null) return null; if (!v || !vnutri(p.r, x, z)) continue; o.push({ typ: 'pole', id, x, z, a: nah(id, 4) * 6.283 }); break; } }
    return o;
  }
  /** pravdepodobnosť, že sa na mieste práve niečo deje */
  sanca(s, H, R) {
    const den = H > 8 && H < (R === 2 ? 16.5 : R ? 18.5 : 20.3), po = H > 13.5; if (!den || this.h.ces.prsi) return 0;
    if (s.typ === 'zahrada') return R === 2 ? (H < 12 ? 0.75 : 0.4) : R ? 0.55 : H > 11.5 && H < 15.5 ? 0.12 : 0.5; if (s.typ === 'lavicka' || s.typ === 'stanica') return R === 2 ? 0.05 : R ? 0.4 : 0.65; if (s.typ === 'susedia') return R === 2 ? 0.35 : 0.55; if (s.typ === 'deti') return po ? (R === 2 ? 0.45 : 0.6) : 0.15;
    if (s.typ === 'ihrisko') return R === 2 ? (po ? 0.35 : 0.15) : po ? 0.9 : 0.5; if (s.typ === 'lopta') return s.q.zapas || R === 2 ? 0 : po ? 0.6 : 0.2; if (s.typ === 'pole') return R === 1 && H < 17 ? 0.7 : 0; return 0;
  }
  // ------------------------------------------------ kto tam je
  obsad(s, h, R) {
    const { land } = this.h, L = [], y = land.y(s.x, s.z, 0), poz = (dx, dz) => ({ x: s.x + dx, z: s.z + dz }), c = Math.cos(s.a || 0), z0 = Math.sin(s.a || 0), miestne = (a, b) => ({ x: s.x + a * c + b * z0, z: s.z - a * z0 + b * c }); /* a vpravo, b dozadu */ s.pohyb = null; s.lopta = null;
    if (s.typ === 'zahrada') { if (R === 2) { if (this.sneh(y)) L.push(this.clovek(cislo(h, 1), { ...poz(0, 0), a: s.a + 1.57, typ: 8, r: 2.6 })); } else { L.push(this.clovek(cislo(h, 1), { ...poz(0, 0), a: s.a + (nah(h, 5) - 0.5) * 2, typ: nah(h, 2) < 0.6 ? 6 : 7, r: 2.3 })); if (nah(h, 3) < 0.35) L.push(this.clovek(cislo(h, 4), { ...miestne(1.7, 0.4), a: s.a + 0.6, typ: 7, r: 1.8 })); } }
    else if (s.typ === 'lavicka' || s.typ === 'stanica') { const n = nah(h, 1) < 0.55 ? 1 : 2; for (let i = 0; i < n; i++) L.push(this.clovek(cislo(h, 2, i), { ...miestne(n === 1 ? (nah(h, 6) - 0.5) * 0.7 : i ? 0.42 : -0.4, -0.03), a: s.a + (n === 2 ? (i ? 0.16 : -0.16) : 0), typ: 5, r: 0 })); }
    else if (s.typ === 'susedia') for (const e of [-1, 1]) L.push(this.clovek(cislo(h, e), { ...miestne(e * 0.52, 0), a: s.a + e * 1.5, typ: e > 0 || nah(h, 7) < 0.4 ? 9 : 0, r: e > 0 ? 1.9 : 1.3 }));
    else if (s.typ === 'pole') { const n = 3 + nah(h, 1) * 4 | 0; for (let i = 0; i < n; i++) L.push(this.clovek(cislo(h, 2, i), { ...miestne((i - n / 2) * 1.7, nah(h, 3, i) * 1.4), a: s.a + (nah(h, 4, i) - 0.5) * 0.3, typ: nah(h, 5, i) < 0.6 ? 6 : 7, r: 1.7 + nah(h, 6, i) })); }
    else if (s.typ === 'deti') { const n = 2 + nah(h, 1) * 2 | 0; for (let i = 0; i < n; i++) this.beha(L, cislo(h, 2, i), miestne((nah(h, 3, i) - 0.5) * 3.2, (nah(h, 4, i) - 0.5) * 3), miestne((nah(h, 5, i) - 0.5) * 3.2, (nah(h, 6, i) - 0.5) * 3)); }
    else if (s.typ === 'ihrisko') this.ihrisko(s, h, L); else if (s.typ === 'lopta') this.partia(s, h, L);
    s.L = L.filter((q) => { const v = land.y(q.x, q.z, null); if (v === null) return false; q.y = v + 0.02; return true; });
  }
  /** dieťa pobehuje medzi dvoma miestami, na konci sa chvíľu zastaví */
  beha(L, h, A, B) { const d = Math.hypot(A.x - B.x, A.z - B.z); if (d < 0.6) return; L.push(this.clovek(h, { ...A, a: 0, dieta: true, A, B, d, v: 1.7 + nah(h, 8) * 1.1, st: 1 + nah(h, 9) * 4, r: 0 })); }
  ihrisko(s, h, L) {
    const q = s.q, W = (u, v) => ({ x: q.x + u * q.c - v * q.s, z: q.z + u * q.s + v * q.c }), Z = zostava(q), n = Math.min(9, 2 + q.L * q.W / 60 + nah(h, 1) * 2 | 0), bod = (i, k) => { const p = Z[nah(h, 11, i, k) * Z.length | 0]; if (!p) return [(nah(h, 12, i, k) - 0.5) * q.L * 0.7, (nah(h, 13, i, k) - 0.5) * q.W * 0.7]; const a = nah(h, 14, i, k) * 6.283; return [p.u + Math.cos(a) * p.r * 0.95, p.v + Math.sin(a) * p.r * 0.95]; }, dnu = ([u, v]) => Math.abs(u) < q.L / 2 && Math.abs(v) < q.W / 2;
    const cez = (a, b) => Z.some((p) => { const dx = b[0] - a[0], dz = b[1] - a[1], k = Math.max(0, Math.min(1, ((p.u - a[0]) * dx + (p.v - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(a[0] + dx * k - p.u, a[1] + dz * k - p.v) < p.r * 0.72; });
    for (let i = 0; i < n; i++) for (let k = 0; k < 6; k += 2) { const a = bod(i, k), b = bod(i, k + 1); if (!dnu(a) || !dnu(b) || cez(a, b)) continue; this.beha(L, cislo(h, 15, i), W(...a), W(...b)); break; }
    const p = Z.find((e) => e.k === 'pieskovisko'); if (p) for (let i = 0; i < 2; i++) L.push(this.clovek(cislo(h, 16, i), { ...W(p.u + (i ? 0.7 : -0.6), p.v + (i ? 0.3 : -0.4)), a: i ? 1.2 : -1.5, typ: 7, dieta: true, r: 2.1 }));
    if (q.L > 9) { const a = q.a + Math.PI / 2; for (const e of nah(h, 17) < 0.5 ? [-0.45] : [-0.45, 0.45]) { const m = W(e, q.W / 2 - 0.8); L.push(this.clovek(cislo(h, 18, e > 0 ? 1 : 0), { ...m, a: Math.PI / 2 - a, typ: 5, r: 0 })); } } if (nah(h, 19) < 0.7) { const m = W(-q.L * 0.42, q.W * 0.3); L.push(this.clovek(cislo(h, 20), { ...m, a: Math.atan2(m.x - q.x, m.z - q.z), typ: 0, r: 0 })); }
  }
  /** partia s loptou: prihrávka za prihrávkou, komu letí, ten jej ide naproti */
  partia(s, h, L) {
    const q = s.q, r = (q.R && q.R[0]) || { u: 0, v: 0, l: q.L, w: q.W, t: 0 }, l = Math.min(r.l * 0.8, 34), w = Math.min(r.w * 0.8, 20), po = r.l > 45 ? (nah(h, 1) < 0.5 ? -1 : 1) * (r.l * 0.4 - l / 2) : 0, W = (u, v) => { const a = r.t ? -v : u, b = r.t ? u : v; return [q.x + (r.u + a) * q.c - (r.v + b) * q.s, q.z + (r.u + a) * q.s + (r.v + b) * q.c]; }, n = Math.max(3, Math.min(9, l * w / 45 + 2 | 0)), H = Array.from({ length: n }, (_, i) => { const g = i * 2.39996 + nah(h, 2), e = Math.sqrt((i + 0.6) / n); return [po + Math.cos(g) * e * l / 2, Math.sin(g) * e * w / 2]; }), dosp = nah(h, 3) < 0.4;
    H.forEach((m, i) => { const [x, z] = W(...m); L.push(this.clovek(cislo(h, 4, i), { x, z, a: 0, dieta: !dosp, r: 0, i })); }); s.lopta = { H, W, n, h, ruky: LOPTY[q.k] === 2 };
  }
  kto(P, k) { let i = nah(P.h, 7, k) * P.n | 0; if (i === (nah(P.h, 7, k - 1) * P.n | 0)) i = (i + 1) % P.n; return i; }
  hraj(s, T, dt) {
    const P = s.lopta, k = Math.floor(T / HRA), u = T / HRA - k, i0 = this.kto(P, k), i1 = this.kto(P, k + 1), miestoL = (j, i) => [P.H[i][0] + (nah(P.h, 8, j) - 0.5) * 3.4, P.H[i][1] + (nah(P.h, 9, j) - 0.5) * 3.4], B0 = miestoL(k, i0), B1 = miestoL(k + 1, i1), let0 = Math.min(1, u / 0.75), bl = 1 - (1 - let0) ** 1.7, bu = B0[0] + (B1[0] - B0[0]) * bl, bv = B0[1] + (B1[1] - B0[1]) * bl, [bx, bz] = P.W(bu, bv), d = Math.hypot(B1[0] - B0[0], B1[1] - B0[1]);
    const by = this.h.land.y(bx, bz, 0) + (P.ruky ? 1.05 + Math.sin(let0 * Math.PI) * d * 0.13 : 0.12 + Math.abs(Math.sin(let0 * Math.PI)) * Math.min(1.6, d * 0.05)); this.gule.push([bx, by, bz, T * 7]); if (s.kk !== k) { if (s.kk !== undefined && this.kop) this.kop(bx, bz, P.ruky); s.kk = k; }
    const kde = (i, j) => { const H = P.H[i], b = miestoL(j, this.kto(P, j)), c = this.kto(P, j) === i ? 0.9 : 0.18; return [H[0] + (b[0] - H[0]) * c, H[1] + (b[1] - H[1]) * c]; }, e = hl(u);
    for (const q of s.L) { const a = kde(q.i, k), b = kde(q.i, k + 1), [x, z] = P.W(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e); this.posun(q, x, z, dt, bx, bz); }
  }
  /** presunie človeka a podľa rýchlosti ho rozbehne; keď stojí, pozerá na bod px, pz */
  posun(q, x, z, dt, px, pz) { const dx = x - q.x, dz = z - q.z, m = Math.hypot(dx, dz), v = dt > 0 ? Math.min(6, m / dt) : 0; q.v2 = (q.v2 || 0) + (v - (q.v2 || 0)) * Math.min(1, dt * 8); const a = q.v2 > 0.45 ? Math.atan2(-dx, -dz) : Math.atan2(-(px - x), -(pz - z)); if (m > 1e-4 || q.v2 < 0.45) { let e = a - q.a; e = mod(e + Math.PI, 6.283185) - Math.PI; q.a += e * Math.min(1, dt * 7); } q.x = x; q.z = z; q.w = Math.min(1.55, q.v2 / 1.35); q.f += dt * Math.max(2, q.v2) * 4.6 * (q.dieta ? 1.35 : 1) * (q.v2 > 0.2 ? 1 : 0); const y = this.h.land.y(x, z, null); if (y !== null) q.y = y + 0.02; }

  /** lavičky v okolí stanice stoja ďalej od steny, aby nezavadzali dverám, nikdy nie na nástupišti */
  stanice(c) {
    const { ces, land } = this.h, Z = ces.lavStanica = ces.lavStanica || new Map(); for (const i of this.st.keys()) if (!ces.st.has(i)) { this.st.delete(i); Z.delete(i); }
    for (const i of ces.st.keys()) { const M = ces.predStanicou(i), v = this.st.get(i); if (v && v.M === M) continue; const L = [], V = M.filter((m) => Math.hypot(m[0] - m[2], m[1] - m[3]) > 2.4); this.st.set(i, { M, L }); if (V.length >= 3) for (const k of V.length > 7 ? [0.3, 0.72] : [0.5]) { const m = V[V.length * k | 0], d = Math.hypot(m[0] - m[2], m[1] - m[3]), nx = (m[0] - m[2]) / d, nz = (m[1] - m[3]) / d; if (land.at(m[0], m[1])) L.push({ typ: 'stanica', id: cislo(ces.klStanice(i), k * 100 | 0, 5), x: m[0], z: m[1], a: Math.atan2(-nx, -nz) }); } Z.set(i, L); }
  }
  update(c, dt) {
    const { land, ces, plan } = this.h; ces.doma = this.v; if (ces.on === false) { this.lav.count = this.lop.count = 0; return; } const T = plan.cas(), max = Math.round(ces.max / 4); this.gule = [];
    if ((this.t -= dt) <= 0) {
      this.t = 1; const R = rok(), H = this.h.hod(), X = Math.floor(c.x / 200), Z = Math.floor(c.z / 200), zive = new Set(); let nove = 1; // naraz sa prehľadá len jeden nový štvorec
      for (let i = X - 2; i <= X + 2; i++) for (let j = Z - 2; j <= Z + 2; j++) { const k = i + ',' + j, ch = land.ch.get(k); if (!ch) continue; zive.add(k); const s = this.S.get(k); if ((s && s.ch === ch && s.hs === ch.hs && s.n === (ch.hs || []).length) || nove <= 0) continue; nove--; const o = this.miesta(ch); if (o) this.S.set(k, { ch, hs: ch.hs, n: (ch.hs || []).length, o }); } if (nove < 1) this.t = 0.15; for (const k of this.S.keys()) if (!zive.has(k)) this.S.delete(k); this.stanice(c);
      const A = []; for (const o of [...[...this.S.values()].map((s) => s.o), ...[...this.st.values()].map((s) => s.L)]) for (const s of o) { const D = Math.hypot(s.x - c.x, s.z - c.z); s.D = D; if (D > DOSAH) { s.kl = undefined; s.L = null; continue; }
        const kl = Math.floor((T + mod(s.id, USEK)) / USEK), je = nah(s.id, kl, 30) < this.sanca(s, H, R) * (ces.podiel ?? 1); if (s.kl === undefined || ((s.kl !== kl || s.je !== je) && (D > 110 || (!je && ces.prsi && D > 45)))) { s.kl = kl; s.je = je; if (je) this.obsad(s, cislo(s.id, kl), R); else { s.L = null; s.lopta = null; } } A.push(s); } // pred očami nikto nezmizne ani sa nezjaví
      A.sort((a, b) => a.D - b.D); this.A = A; let n = 0; for (const s of A) { s.kresli = !!(s.L && s.L.length && !(s.lopta && s.q.zapas) && n + s.L.length <= max); if (s.kresli) n += s.L.length; }
      let i = 0; for (const s of A) if ((s.typ === 'lavicka' || s.typ === 'stanica') && i < 48) { const y = land.y(s.x, s.z, null); if (y !== null) this.lav.setMatrixAt(i++, this.M.makeRotationY(s.a).setPosition(s.x, y, s.z)); } this.lav.count = i; this.lav.visible = i > 0; this.lav.instanceMatrix.needsUpdate = true;
    }
    this.v.length = 0; for (const s of this.A || []) { if (!s.kresli) continue; if (s.lopta) this.hraj(s, T, dt);
      for (const q of s.L) { if (q.A) { const t = q.d / q.v, P = 2 * (t + q.st), e = mod(T + nah(q.h, 12) * 50, P), u = e < t ? e / t : e < t + q.st ? 1 : e < 2 * t + q.st ? 1 - (e - t - q.st) / t : 0, k = hl(u), n = e > t && e < t + q.st ? q.A : q.B; this.posun(q, q.A.x + (q.B.x - q.A.x) * k, q.A.z + (q.B.z - q.A.z) * k, dt, n.x, n.z); } else if (q.r) q.f = T % 10000 * q.r + nah(q.h, 3) * 9; this.v.push(q); } }
    if (this.navyse) this.v.push(...(ces.podiel < 1 ? this.navyse.filter((q) => q.typ === 5 /* sedí v stroji */ || nah(q.h, 91) < ces.podiel) : this.navyse)); /* zima.js */ const G = this.gule.slice(0, 8); G.forEach((g, i) => this.lop.setMatrixAt(i, this.M.makeRotationX(g[3]).setPosition(g[0], g[1], g[2]))); this.lop.count = G.length; this.lop.visible = G.length > 0; if (G.length) this.lop.instanceMatrix.needsUpdate = true;
  }
}
const vnutri = (g, x, z) => { let v = false; for (let i = 0, j = g.length - 2; i < g.length; j = i, i += 2) if ((g[i + 1] > z) !== (g[j + 1] > z) && x < (g[j] - g[i]) * (z - g[i + 1]) / (g[j + 1] - g[i + 1]) + g[i]) v = !v; return v; };
