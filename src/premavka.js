// Cestná premávka podľa mapy: autá na cestách okolo vlaku, závory a výstražníky na priecestiach, čakajúce kolóny.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { stlpik, kriz, rameno, skrina, odstup, skupiny, povrch as vyskaCesty, LAMPY, OS, RZ } from './priecestie.js';
import { textMat } from './world.js';
import { Flota, DRUHY, FARBY } from './auta.js';
import { pred, zad, TAH } from './vozidla.js';
import { sirka } from './paint.js';
import { PlanAut, nah, cislo, miesto, HUST, stupne, zber } from './plan-aut.js';
import { Majak } from './majak.js';
import { POC } from './rocne.js';
import { vPodjazdeAuto } from './podjazdy.js';

/** uzavreté areály [koľaj, metre na nej, okruh]: vnútorné cesty vedú tesne popri koľajach a cez ne bez priecestia, verejná premávka tam nejazdí (opravovňa vozňov v Trnave) */
const ZATVORENE = [[3944, 330, 330]];
const KL = { motorway: [31, 2.6, 2.6], trunk: [25, 2.2, 2], primary: [21, 1.8, 1.7], secondary: [19, 1.7, 1.2], tertiary: [15, 1.6, 0.9], minor: [10.5, 1.45, 0.32], service: [6, 1.15, 0.1] }; // rýchlosť m/s, odstup pruhu, hustota
const R = 1000, R2 = 1500; // m, kde autá jazdia a z akého okolia sa berú cesty (kto odíde kúsok za okraj, ide ďalej podľa plánu)
/** zastúpenie druhov vozidiel: [druh, podiel] na veľkých cestách a v obciach */
const VELKE = [[0, 18], [1, 18], [5, 17], [6, 15], [7, 5], [2, 9], [8, 3], [3, 5], [9, 5], [4, 3], [11, 2], [18, 1.6], [19, 2], [20, 2], [22, 2.5]], MALE = [[0, 27], [1, 18], [5, 14], [6, 14], [7, 13], [2, 7], [8, 4], [11, 1.5], [12, 2], [17, 2.2], [18, 0.6], [20, 1.2], [22, 0.8]];
const hladko = (k) => k * k * (3 - 2 * k);
const BIC = 16, FB = [0x1c1d20, 0xb02a22, 0x2a62a8, 0x2f6b3f, 0xe9eaec, 0xd9a02a, 0x5a2f6a];
/** koho sa dá obísť: cyklista a smetiarske auto, ktoré stojí pri domoch */
const pomaly = (q) => q.k === BIC || (q.k === 17 && q.sto > 0);
const vyber = (L, bez, u) => { const M = bez ? L.filter((q) => !bez.includes(q[0])) : L; let r = u * M.reduce((a, q) => a + q[1], 0); for (const [k, p] of M) if ((r -= p) <= 0) return k; return 0; };
const BL = [0, 900, 1800]; // stredy oblastí s premávkou: vlak a dve miesta na trati pred ním

/** jednosmerná cesta stočená stále vľavo s polomerom do 28 m je kus kruhového objazdu */
const obluk = (g, n, l) => { let u = 0; for (let i = 2; i < n; i++) { const a = Math.atan2(g[2 * i - 2] - g[2 * i - 4], g[2 * i - 1] - g[2 * i - 3]), b = Math.atan2(g[2 * i] - g[2 * i - 2], g[2 * i + 1] - g[2 * i - 1]); u += Math.atan2(Math.sin(b - a), Math.cos(b - a)); } return Math.abs(u) > 0.8 && l / Math.abs(u) < 28; };
export class Premavka {
  constructor(scene, net, world, land, snd) {
    Object.assign(this, { scene, net, world, land, snd }); this.fl = new Flota(scene, 230); this.max = 90; this.podiel = 1; this.plan = new PlanAut(this, { diel: (l) => Math.min(1, this.max / 2 / (l.f.tw || 1)) }); /* v hustej dlaždici mapy ide menej áut, rovnako u všetkých hráčov */ this.majak = new Majak(scene, snd); this.reset();
    this.lampG = new THREE.CircleGeometry(0.1, 16); this.red = new THREE.MeshBasicMaterial({ color: 0xff2412, fog: false }); this.off = new THREE.MeshBasicMaterial({ color: 0x2a0d0a }); this.armOff = new THREE.MeshBasicMaterial({ color: 0x5a100c }); this.ziara = new THREE.MeshBasicMaterial({ color: 0xff2a14, transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); this.GE = {};
  }
  tvar(k, fn) { return this.GE[k] || (this.GE[k] = fn()); }
  reset() { this.cars = []; this.jazdci = []; this.lines = []; this.keys = ''; for (const g of this.groups || []) this.scene.remove(g.G); this.groups = []; this.gn = -1; this.t = 0; if (this.fl) this.fl.clear(); this.plan.reset(); }

  // --- cesty z načítaných dlaždíc
  roads(c) {
    this.C = this.spots(c); if (this.rob) { if (this.rob.next().done) this.rob = null; return; } /* zoznam ciest sa pripravuje po kúskoch, autá zatiaľ jazdia po starom */ const T = this.land.t, ts = [...T.v.values()].filter((t) => t.z === 14 && t.ok === 1), k = ts.map((t) => t.x + '/' + t.y).sort().join() + '|' + this.world.crossings.length; if (k === this.keys && Math.hypot(c.x - this.lx, c.z - this.lz) < 250) return; this.keys = k; this.lx = c.x; this.lz = c.z; const it = this.cesty(ts, this.C); if (this.lines.length) this.rob = it; else while (!it.next().done);
  }
  * cesty(ts, CC) {
    let t0 = performance.now(); const dost = () => performance.now() - t0 > 1; const X = new Map(), GR = this.groups;
    const old = new Map(this.lines.map((l) => [l.g, l])), L = [], ZA = ZATVORENE.filter(([e]) => this.net.edges[e]).map(([e, s, r]) => { const p = this.net.at(e, s, {}); return [p.x, p.z, r]; });
    for (const t of ts) { const F = t.data.transportation || []; if (F.length && F[0].tw === undefined) { let w = 0; for (const f of F) { if (dost()) { yield; t0 = performance.now(); } if (f.t === 2 && KL[f.c] && !f.pe && !f.za && !f.nedok && f.b !== 'tunnel') for (const g of f.r) for (let i = 3; i < g.length; i += 2) w += Math.hypot(g[i - 1] - g[i - 3], g[i] - g[i - 2]) * KL[f.c][2]; } for (const f of F) f.tw = w * HUST; } }
    for (const t of ts) for (const [fi, f] of (t.data.transportation || []).entries()) { if (dost()) { yield; t0 = performance.now(); } if (f.t !== 2 || !KL[f.c] || f.pe || f.za || f.nedok /* nedokončený most, pešia cesta alebo zákaz vjazdu */ || f.b === 'tunnel' || !CC.some((q) => !(f.x1 < q[0] - R2 || f.x0 > q[0] + R2 || f.z1 < q[1] - R2 || f.z0 > q[1] + R2))) continue;
      for (const [ri, g] of f.r.entries()) { if (f.c === 'service' && ZA.some(([x, z, r]) => Math.hypot(g[0] - x, g[1] - z) < r && Math.hypot(g[g.length - 2] - x, g[g.length - 1] - z) < r)) continue; let l = old.get(g); if (!l) { const n = g.length / 2, s = [0]; for (let i = 1; i < n; i++) s.push(s[i - 1] + Math.hypot(g[2 * i] - g[2 * i - 2], g[2 * i + 1] - g[2 * i - 1])); if (s[n - 1] < 12) continue; l = { g, n, s, len: s[n - 1], c: f.c, k: KL[f.c], f, id: (this.nid = (this.nid || 0) + 1), kl: cislo(t.x, t.y, fi, ri), kr: !!f.o && (Math.hypot(g[0] - g[2 * n - 2], g[1] - g[2 * n - 1]) < 3 || obluk(g, n, s[n - 1])) /* kruhový objazd, aj rozdelený na kúsky */ }; /* id sa nikdy neopakuje, aj keď cesty pribúdajú po častiach; kl je rovnaké u všetkých hráčov */ } X.set(l, []); L.push(l); } }
    yield; t0 = performance.now(); const zz = this.zastavky(ts, L); let zv; for (;;) { const q = zz.next(); if (q.done) { zv = q.value; break; } yield; } t0 = performance.now();
    for (const G of GR) { if (dost()) { yield; t0 = performance.now(); } for (const l of L) { if (G.x < l.f.x0 - 9 || G.x > l.f.x1 + 9 || G.z < l.f.z0 - 9 || G.z > l.f.z1 + 9) continue; let b = 9, bs = 0; for (let i = 1; i < l.n; i++) { const x0 = l.g[2 * i - 2], z0 = l.g[2 * i - 1], dx = l.g[2 * i] - x0, dz = l.g[2 * i + 1] - z0, q = Math.max(0, Math.min(1, ((G.x - x0) * dx + (G.z - z0) * dz) / (dx * dx + dz * dz || 1e-9))), d = Math.hypot(x0 + dx * q - G.x, z0 + dz * q - G.z); if (d < b) { b = d; bs = l.s[i - 1] + (l.s[i] - l.s[i - 1]) * q; } } if (b < 7) { const x = { G, s: bs }; x.st = [this.stojka(l, x, 1), this.stojka(l, x, -1)]; X.get(l).push(x); } } }
    yield; this.nadviaz(L, X); yield;
    // všetko sa vymení naraz
    for (const [l, x] of X) { l.x = x; l.ok1 = l.ok2 = null; l.z = zv.M.get(l) || null; } this.Z = zv.Z; this.lines = L; this.LS = new Set(L); for (const c of this.cars) { if (!this.LS.has(c.l) && !c.zr) c.dead = true; c.nx = undefined; }
    this.vaha = L.reduce((a, l) => a + (CC.some((q) => !(l.f.x1 < q[0] - R || l.f.x0 > q[0] + R || l.f.z1 < q[1] - R || l.f.z0 > q[1] + R)) ? l.len * l.k[2] * Math.min(1, this.max / 2 / (l.f.tw || 1)) : 0), 0) * HUST; this.want = Math.min(this.max, Math.round(this.vaha));
  }
  /** ako ďaleko od osi cesty ide bicykel */
  okraj(l) { return Math.max(l.k[1], sirka(l.f) / 2 - 0.45); }
  /** ako ďaleko pred stredom priecestia G musí auto idúce v smere d ostať, aby ho vlak nezachytil; pri šikmej ceste alebo ceste popri trati je to viac než pri kolmej */
  stojka(l, x, d) {
    const G = x.G, st = Math.max(-G.a, G.b) + (G.off || 4.6), p = {}; let von = st, dost = 0;
    for (let q = Math.floor(st); q < 60 && dost < 4; q++) { const s = x.s - d * q, s1 = Math.max(0, Math.min(l.len, s)); this.pt(l, s1, p); /* za koncom úseku rovno ďalej */ p.x += p.tx * (s - s1); p.z += p.tz * (s - s1); const n = Math.min(...[l.k[1], this.okraj(l)].map((o) => this.net.near(p.x - p.tz * d * o, p.z + p.tx * d * o, 8))); if (n < (q > 14 ? 1.2 : 3.1) /* ďalej od priecestia sa auto koľaji vyhne samo, odKolaje */) { von = q + 1; dost = 0; } else dost++; }
    return von;
  }
  /** cesta vedená tesne popri koľaji (mimo priecestia): o koľko metrov nabok má auto v smere d ísť, aby ho vlak nezachytil; hodnoty po 4 m sa rátajú raz */
  odKolaje(l, s, d) {
    const k = d > 0 ? 'ok1' : 'ok2'; let U = l[k]; if (!U || U.znova < this.t) U = l[k] = this.popri(l, d); if (!U.h) return 0;
    const i = Math.max(0, Math.min(U.h.length - 1, s / 4)), a = Math.floor(i); return U.h[a] + ((U.h[a + 1] ?? U.h[a]) - U.h[a]) * (i - a);
  }
  popri(l, d) {
    if (l.f.b) return { h: null, znova: Infinity }; const N = Math.floor(l.len / 4) + 1, p = {}, ZLE = []; let caka = false, je = false;
    const vedla = (i, u) => { this.pt(l, Math.min(l.len, i * 4), p); return Math.min(...[l.k[1], this.okraj(l)].map((o) => this.net.near(p.x - p.tz * d * (o + u), p.z + p.tx * d * (o + u), 8))); };
    for (let i = 0; i < N; i++) { ZLE[i] = false; const q = Math.min(l.len, i * 4); if (l.x.some((x) => q > x.s - Math.min(14, x.st[0]) && q < x.s + Math.min(14, x.st[1])) || vedla(i, 0) >= 3.1) continue; const y = this.land.y(p.x, p.z, null), Y = this.net.yNear(p.x, p.z, 12); if (y === null || y === undefined) caka = true; else if (Y !== null && Y !== undefined && Math.abs(Y - y) > 2.6) continue; ZLE[i] = je = true; }
    const znova = caka ? this.t + 5 : Infinity; if (!je) return { h: null, znova }; const h = new Float32Array(N);
    for (let i = 0; i < N; i++) { if (!ZLE[i]) continue; let j = i; while (j < N && ZLE[j]) j++; let naj = null; // celý súvislý kus na jednu stranu, na tú bližšiu; kde sa to nedá (cesta koľaj pretína), ostane po starom
      for (const z of [1, -1]) { const H = []; let S = 0; for (let m = i; m < j; m++) { let u = 0.25; while (u <= 5 && vedla(m, z * u) < 3.1) u += 0.25; if (u > 5) { S = Infinity; break; } H.push(z * u); S += u; } if (S < Infinity && (!naj || S < naj.S)) naj = { H, S }; }
      if (naj) naj.H.forEach((u, m) => { h[i + m] = u; }); i = j; }
    for (let i = 1; i < N; i++) if (Math.abs(h[i]) < Math.abs(h[i - 1]) - 1) h[i] = Math.sign(h[i - 1]) * (Math.abs(h[i - 1]) - 1); for (let i = N - 2; i >= 0; i--) if (Math.abs(h[i]) < Math.abs(h[i + 1]) - 1) h[i] = Math.sign(h[i + 1]) * (Math.abs(h[i + 1]) - 1); // plynulý nábeh
    return { h, znova };
  }
  spots(c) { const a = [[c.x, c.z]]; for (const b of BL) if (b) { const w = (this.way || []).find((q) => q[2] === b); if (w) a.push(w); } return a; }
  inside(x, z, m = 1) { return this.C.some((q) => Math.hypot(x - q[0], z - q[1]) < R * m); }
  pt(l, s, o = {}) { let i = 1; while (i < l.n - 1 && l.s[i] < s) i++; const d = l.s[i] - l.s[i - 1] || 1e-9, k = (s - l.s[i - 1]) / d, x0 = l.g[2 * i - 2], z0 = l.g[2 * i - 1]; o.tx = (l.g[2 * i] - x0) / d; o.tz = (l.g[2 * i + 1] - z0) / d; o.x = x0 + o.tx * d * k; o.z = z0 + o.tz * d * k; return o; }

  /** bod a smer cesty bez zlomov: v ohybe sa smer mení postupne na dĺžke w metrov pred ním a za ním, pri konci úseku ostáva po starom */
  ptPlynulo(l, s, o) { this.pt(l, s, o); const w = Math.min(5, s, l.len - s); if (l.n < 3 || w < 0.5) return o; const a = this.pt(l, s - w, this._pa || (this._pa = {})), b = this.pt(l, s + w, this._pb || (this._pb = {})); if (a.tx === b.tx && a.tz === b.tz) return o; const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz); if (L < w) return o; /* otočka */ o.tx = dx / L; o.tz = dz / L; o.x = o.x * 0.5 + (a.x + b.x) * 0.25; o.z = o.z * 0.5 + (a.z + b.z) * 0.25; return o; }
  /** najvyššia rýchlosť v mieste s pri jazde v smere d, aby auto prešlo zákruty pred sebou bez šmyku a brzdilo postupne; hodnoty po 5 m sa rátajú raz */
  zakruta(l, s, d) {
    if (l.n < 3) return 99; let Z = l.zk; if (!Z) { const N = Math.ceil(l.len / 5) + 1, a = {}, b = {}, V = new Float32Array(N).fill(99); for (let i = 0; i < N; i++) { const q = Math.min(l.len, i * 5), w = Math.min(10, q, l.len - q); if (w < 4) continue; this.pt(l, q - w, a); this.pt(l, q + w, b); let u = Math.abs(Math.atan2(a.tx * b.tz - a.tz * b.tx, a.tx * b.tx + a.tz * b.tz)); if (u > 0.06) V[i] = Math.max(3.5, Math.sqrt(2.6 * 2 * w / u)); }
      const A = V.slice(), B = V.slice(); for (let i = N - 2; i >= 0; i--) A[i] = Math.min(A[i], Math.sqrt(A[i + 1] ** 2 + 18)); for (let i = 1; i < N; i++) B[i] = Math.min(B[i], Math.sqrt(B[i - 1] ** 2 + 18)); Z = l.zk = [A, B]; }
    const H = Z[d > 0 ? 0 : 1], i = Math.max(0, Math.min(H.length - 1, s / 5)), k = Math.floor(i), v = H[k]; return v + ((H[k + 1] ?? v) - v) * (i - k);
  }

  /** cyklisti jazdia po menších cestách, cez deň a v zime len občas; druh, farba a povaha vodiča podľa čísla h; u všetkých hráčov rovnaké */
  vlastnosti(l, h, druh) {
    const u = (i) => nah(h, i), zima = POC.uRok.value.x > 0.5, H = this.hod ?? 12, bez = [...(l.c === 'tertiary' ? [9] : []), zima ? 11 : 22, ...(H < 5.5 || H > 15.5 ? [17] : []), ...(H < 5 || H > 19 ? [18, 19] : [])] /* motorky jazdia len mimo zimy, sypač len v zime, smetiari ráno */, z = (L, i) => L[u(i) * L.length | 0], cyk = !druh && l.k[0] < 20 && this.hod !== undefined && u(16) < (l.k[0] > 14 ? 0.07 : 0.17) * (zima ? 0.25 : H > 7 && H < 20 ? (POC.uRok.value.y + POC.uRok.value.z > 0.5 ? 1.1 : 1.6) : 0.4), k = druh || (cyk ? BIC : 0) || (l.k[0] > 14 ? vyber(VELKE, bez, u(11)) : vyber(MALE, bez, u(11)));
    return { k, f: k > 12 && k < 16 ? 1.45 : 0.85 + u(12) * 0.3, nc: z([0xe9eaec, 0x1f4f8a, 0xb02a22, 0x2f6b3f, 0xd9a02a, 0x5d646b], 13), c: k === BIC ? z(FB, 14) : k === 13 ? 0xf2dc2a : k === 14 ? 0xb81c16 : k === 15 ? 0xeef0f2 : k === 3 || k === 9 ? FARBY[u(14) * 6 | 0] : k === 12 ? z([0x3a7a35, 0xb02a22, 0x2a62a8], 14) : k === 4 ? z([0xe9eaec, 0x1f5f9a, 0xc23a1c], 14) : k === 17 ? z([0xe87a1c, 0x2f7a3f, 0xe9eaec], 14) : k === 18 ? z([0x2f5f9f, 0xb02a22, 0xd9a02a, 0x2f7a3f], 14) : k === 19 ? z([0x2f5f3f, 0xe9eaec, 0x9c1f1f, 0x1f3f7a], 14) : k === 22 ? 0xe87a1c : z(FARBY, 14), lpr: u(15) };
  }
  spawn(c, l, s, d, v, h = Math.random() * 2 ** 31 | 0, V = this.vlastnosti(l, h)) { if (l.f.o) d = l.f.o; /* jednosmerná cesta */ const q = { ...V, h, hn: 0, l, s, d, v: v ?? l.k[0] * 0.8, a: null, lp: l.f.o && KL[l.c][1] > 2 && V.lpr < 0.3 ? -1 : 1 }; { const p = this.pt(l, s); q.sx = p.x; q.sz = p.z; } this.cars.push(q); return q; }
  /** počet áut z nastavení hráča v % (100 = 150 áut naraz). Ubraté autá zmiznú hneď; privolané (zásah, taxík), uviaznuté a vraky ostanú */
  pocet(p) {
    const n = Math.min(1, p / 100), o = this.podiel; this.max = Math.round(p * 1.5); this.podiel = n; if (n < o) this.plan.uber(n / o); if (n < o) for (const c of this.cars) if (c.pl && !c.maj && !c.ciel && !c.stuck && !c.zr && !(c.G && c.G.closed) && nah(c.pl.h, 91) >= n / o) c.dead = true;
  }
  vycisti() { this.cars = this.cars.filter((c) => c.zr || c.stuck); }
  /** auto zo spoločného plánu vyrazí */
  /** ide auto z plánu rýchlosťou v na zatvorené priecestie, pred ktorým by pohodlne nezastavilo? */
  predZavrenym(q, v) { return (q.l.x || []).some((x) => { const D = (x.s - q.s) * q.d; return x.G.closed && (!x.d || x.d === q.d) && D > -18 && D < x.st[q.d > 0 ? 0 : 1] + 10 + v * v / 5; }); }
  zPlanu(q) { const c = this.spawn(null, q.l, q.s, q.d, PlanAut.rychlost(q, q.l), q.h, { k: q.k, f: q.f, nc: q.nc, c: q.c, lpr: q.lpr }); c.hn = q.hn; c.tn = q.tn; c.pl = q; c.maj = q.maj; return c; }
  /** podiel áut podľa hodiny: ráno a poobede špička, v noci skoro prázdno */
  hodina(h) { return h < 4.5 ? 0.12 : h < 6 ? 0.4 : h < 8.5 ? 1 : h < 14 ? 0.8 : h < 18 ? 1 : h < 20 ? 0.65 : h < 22 ? 0.4 : 0.2; }

  // --- priecestia: koľaje pri sebe tvoria jedno
  crossings() {
    if (this.gn === this.world.crossings.length) return; this.gn = this.world.crossings.length; for (const g of this.groups) this.scene.remove(g.G); this.groups = []; const L = skupiny(this.world.crossings.filter((x) => !x.track), this.net);
    for (const m of L) { const a = m[0];
      const u = a.u, x = m.reduce((s, q) => s + q.x, 0) / m.length, z = m.reduce((s, q) => s + q.z, 0) / m.length, y = m.reduce((s, q) => s + q.y, 0) / m.length, pr = m.map((q) => (q.x - x) * u[0] + (q.z - z) * u[1]); this.groups.push({ m, u, x, z, y, a: Math.min(...pr), b: Math.max(...pr), w: a.w, bar: m.some((q) => q.bar), bez: !m.some((q) => q.bar) && m.some((q) => q.bez), pomaly: m.every((q) => (this.net.edges[q.e] || {}).hist) /* historická trať: vlak ide najviac 30 km/h, každý vodič ho vidí včas */, k: 0, closed: false, sk: Math.max(0.45, Math.min(...m.map((q) => { const t = this.net.at(q.e, q.s); return Math.abs(-t.tx * u[1] + t.tz * u[0]); }))) }); }
    for (const g of this.groups) { const v = [-g.u[1], g.u[0]]; g.off = Math.max(...g.m.map((q) => odstup(g.w, Math.abs(q.n[0] * g.u[0] + q.n[1] * g.u[1]), q.n[0] * v[0] + q.n[1] * v[1]))); g.el = g.m.some((q) => this.net.edges[q.e].el); }
    this.keys = '';
  }
  /** kde stoja stĺpiky priecestia: vpravo od cesty pred koľajou, nikdy nie na ceste popri trati. Keď tam vedie iná cesta, stĺpik ide bližšie ku koľaji, potom ďalej nabok, nakoniec za ňu */
  stlpiky(g) {
    const v = [-g.u[1], g.u[0]], off = g.off || 4.6, side = g.w / 2 + 0.95, W = this.world, O = [], uz = g.m.length > 0 && g.m.every((q) => (this.net.edges[q.e] || {}).rz < 1435), bl = uz ? 1.85 : 2.2;
    for (const s of [-1, 1]) { const na = (p, b) => { const o = (s < 0 ? g.a : g.b) + s * p; return { s, o, b: b - side, px: g.u[0] * o - v[0] * b * s, pz: g.u[1] * o - v[1] * b * s }; }, ok = (q) => this.net.near(g.x + q.px, g.z + q.pz, 4) >= bl && !(W.cestaMapa && W.cestaMapa(g.x + q.px, g.z + q.pz, 0.4, 2.5)) && !(W.naNastupisti && W.naNastupisti(g.x + q.px, g.z + q.pz));
      const rovno = (q) => { const x = g.x + q.px, z = g.z + q.pz, y = W.land && W.land.t ? W.land.y(x, z, null) : null; return y === null || !g.m.length || Math.abs(vyskaCesty(g.m, W.land, x, z)[0] - y) < 0.9; }; /* nie na zráze ani nad potokom */ let naj = null; for (const b of [0, 0.5, 1, 1.7, 2.5]) { for (let p = off; p >= 2 && !naj; p -= 0.3) { const q = na(p, side + b); if (ok(q) && rovno(q)) naj = q; } if (naj) break; } for (let p = off + 0.5; p < off + 14 && !naj; p += 0.5) { const q = na(p, side); if (ok(q) && rovno(q)) naj = q; }
      for (let p = off; p >= 2 && !naj; p -= 0.3) { const q = na(p, side); if (ok(q)) naj = q; } if (!naj) { const q = na(off, side); if (this.net.near(g.x + q.px, g.z + q.pz, 4) >= 2.2 && !(W.cestaMapa && W.cestaMapa(g.x + q.px, g.z + q.pz, 0.4, 2.5))) naj = q; } for (let b = 1; b <= 7 && !naj; b += 1) for (let p = 2; p < off + 14 && !naj; p += 1) { const q = na(p, side + b); if (ok(q)) naj = q; } /* až za cestu alebo nástupište popri trati */ if (naj) O.push(naj); }
    return O;
  }
  gear(g) { // závory a svetlá, až keď je priecestie blízko
    const G = g.G = new THREE.Group(); G.position.set(g.x, g.y, g.z); g.arms = []; g.lamps = []; g.al = []; const v = [-g.u[1], g.u[0]], mt = this.world.m.stat, el = g.el !== false, off = g.off || 4.6, side = g.w / 2 + 0.95, sn = (o, tien = true) => { o.castShadow = tien; o.receiveShadow = true; return o; };
    const povrch = (x, z) => (g.m.length ? vyskaCesty(g.m, this.world.land, g.x + x, g.z + z)[0] - g.y : -0.02);
    g.bezCiest = !!this.world.cestaMapa && this.world.cestaMapa(g.x, g.z) === null; for (const { s, o, b: nab, px, pz } of this.stlpiky(g)) {
      const Q = new THREE.Group(); Q.position.set(px, povrch(px, pz), pz); Q.rotation.y = Math.atan2(g.u[0] * s, g.u[1] * s); G.add(Q); Q.add(sn(new THREE.Mesh(this.tvar('st' + (g.bar ? 1 : g.bez ? 2 : 0) + (el ? 1 : 0), () => (g.bez ? kriz(el) : stlpik(g.bar, el))), mt)));
      if (g.bez) continue; // nezabezpečené priecestie: len výstražný kríž, bez svetiel a zvonenia
      const tab = new THREE.Mesh(this.tvar('tab', () => new THREE.PlaneGeometry(0.76, 0.17)), this.tm || (this.tm = textMat('POZOR VLAK', { bg: '#b81f24', fg: '#ffffff', w: 512, h: 114 }))); tab.position.set(0, 1.86, 0.14); Q.add(tab, sn(new THREE.Mesh(this.tvar('tabz', () => { const b = new Builder(); return b.box(0, 1.86, 0.1, 0.8, 0.21, 0.05, 0xf1f0ea).build(); }), mt), false));
      for (const [x, y] of LAMPY) { const l = new THREE.Mesh(this.lampG, this.off), z = new THREE.Mesh(this.tvar('ziara', () => new THREE.CircleGeometry(0.21, 20)), this.ziara); l.position.set(x, y, 0.17); z.position.set(0, 0, 0.012); z.visible = false; l.add(z); g.lamps.push(l); Q.add(l); }
      if (g.bar) { const L = Math.round((g.w <= 6.6 ? side + g.w / 2 + 0.1 : side + 0.35) * 2 + nab * 2) / 2, [ga, gl] = this.tvar('r' + L, () => rameno(L)), R = new THREE.Group(), al = new THREE.Mesh(gl, this.armOff); R.position.set(0, OS, RZ); R.add(sn(new THREE.Mesh(ga, mt)), al); g.arms.push([R, 1]); g.al.push(al); Q.add(R); }
      if (s > 0 && g.bar) { const a = side + 2.4, d = o + 0.6, x = g.u[0] * d - v[0] * a, z = g.u[1] * d - v[1] * a; if (this.net.near(g.x + x, g.z + z, 5) > 3.6) { const S = sn(new THREE.Mesh(this.tvar('skr', skrina), mt)); S.position.set(x, povrch(x, z) - 0.25, z); S.rotation.y = Q.rotation.y; G.add(S); } } }
    this.scene.add(G);
  }
  /** vlak = { front, rear, v, sg } a cesta vpredu */
  guard(tr, cam, dt) {
    const path = new Map(); for (const p of tr.path) { if (p.d0 > 1600) break; path.set(p.e, p); } const cov = new Set([tr.front.e, tr.rear.e]), v = Math.abs(tr.v); let bell = false;
    const veh = tr.ext && tr.ext.length ? tr.veh.concat(...tr.ext.map((x) => x.veh)) : tr.veh; for (const g of this.groups) {
      const D = Math.hypot(g.x - cam.x, g.z - cam.z); if (D > 2200) { if (g.G) { this.scene.remove(g.G); g.G = null; } g.closed = false; g.k = 0; continue; } if (g.G && g.bezCiest && this.world.cestaMapa(g.x, g.z) !== null) { this.scene.remove(g.G); g.G = null; } /* mapa ciest prišla neskôr, stĺpiky sa rozostavia znova */ const nove = !g.G; if (nove) this.gear(g);
      let near = 1e9, ai = false; for (const x of g.m) { const p = path.get(x.e); if (p) { const d = p.d0 + (x.s - p.from) * p.sign; if (d > -2) near = Math.min(near, d); } } for (const x of tr.ext || []) for (const y of g.m) { const p = x.path.get(y.e); if (p && x.v > 0.6) { const d = p.d0 + (y.s - p.from) * p.sign; if (d > -2 && d < Math.max(120, x.v * 34)) ai = true; } } const on = veh.some((q) => Math.hypot(q[0] - g.x, q[1] - g.z) < q[2] + (g.b - g.a));
      let want = on || ai || (near < 1e8 && (v > 0.6 ? near < Math.max(120, v * 34) : near < (g.closed ? 260 : 45))); if (g.rucne) want = on || ai || g.rucne === 2; /* závory nejdú, autá zastavuje pracovník (src/trat-ulohy.js) */ if (want && !g.closed) { g.closed = true; this.queue(g, cam, nove); } else if (!want && g.closed) g.closed = false;
      g.k += Math.max(-dt / 5, Math.min(dt / 7, (g.closed && !g.rucne ? 1 : 0) - g.k)); const e = g.k * g.k * (3 - 2 * g.k); for (const [A] of g.arms) A.rotation.z = -(1 - e) * 1.45; const bl = !g.nesvieti && ((g.closed && !g.rucne) || g.k > 0.05), ph = Math.floor(this.t * 1.9) % 2; g.lamps.forEach((l, i) => { const z = bl && i % 2 === ph; l.material = z ? this.red : this.off; l.children[0].visible = z; }); for (const l of g.al) l.material = bl ? this.red : this.armOff; if (bl && !g.bez && D < 110 && (1 - D / 110) ** 2 > (bell || 0)) { bell = (1 - D / 110) ** 2; this.gb = g; }
    }
    if (bell && (this.bt = (this.bt || 0) + dt) > 0.52) { this.bt = 0; let smer = 0, vpred = 0.5, w = 0; const g = this.gb, t = performance.now(); if (this.oko) { const M = this.oko.matrixWorld.elements, p = this.oko.position, x = g.x - p.x, z = g.z - p.z, D = Math.hypot(x, z); smer = Math.max(-1, Math.min(1, (x * M[0] + z * M[2]) / Math.max(5, D))); vpred = -(x * M[8] + z * M[10]) / Math.max(5, D); if (this.zg === g && t - this.zt < 1500) w = Math.max(-60, Math.min(60, (D - this.zd) / (t - this.zt) * 1000)); this.zd = D; } this.zg = g; this.zt = t; this.snd.bell(bell * 0.6, smer, 340 / (340 + w), vpred); }
  }
  /** stojí alebo ide už nejaké auto do r metrov? */
  plno(x, z, r) { return this.cars.some((q) => !q.dead && Math.hypot((q.x ?? q.sx) - x, (q.z ?? q.sz) - z) < r); }
  /** pri zatvorení pribudnú autá: ak je priecestie ďaleko, stoja už v rade, inak k závoram prídu z diaľky */
  queue(g, cam, nove) {
    const ide = !nove && Math.hypot(g.x - cam.x, g.z - cam.z) < 200, por = new Map(), gh = cislo(miesto(this.net, g.x, g.z), Math.floor(this.plan.cas() / 120));
    for (const l of this.lines) for (const x of l.x) if (x.G === g) for (const d of x.d ? [x.d] : [1, -1]) { if (l.f.o && l.f.o !== d) continue; const stop = x.st[d > 0 ? 0 : 1] + 1.8, k = Math.sign(this.smer(l, d, g)), u = nah(gh, l.kl, d), n = por.get(k) ?? (l.k[2] > 0.5 ? 2 + (u * 4 | 0) : l.k[2] > 0.2 ? 1 + (u * 3 | 0) : u < 0.5 ? 1 : 0); let m = n;
      for (let i = 0; i < 9 && m > 0 && this.cars.length < 220; i++) { const h = ide ? stop + 55 + i * 19 : stop + 2.5 + i * 7.6, s = x.s - d * h; if (s < 2 || s > l.len - 2) continue; const p = this.pt(l, s); if (this.cars.some((q) => !q.dead && Math.hypot((q.x ?? q.sx) - p.x, (q.z ?? q.sz) - p.z) < 7.2 && (q.l !== l || q.d === d)) || (!nove && Math.hypot(p.x - cam.x, p.z - cam.z) < 380)) continue; /* pred očami sa auto nezjaví */ const c = this.spawn(cam, l, s, d, ide ? l.k[0] * 0.8 : 0, cislo(gh, l.kl, d, i)); if (DRUHY[c.k].l > 5 || TAH[c.k]) c.k = 5; c.G = g; m--; } por.set(k, m); }
  }
  /** z ktorej strany priecestia cesta prichádza */
  smer(l, d, g) { const p = this.pt(l, d > 0 ? 0 : l.len); return (p.x - g.x) * g.u[0] + (p.z - g.z) * g.u[1] || 1; }
  /** cesta sa v mape skladá z úsekov: o závorách musia vedieť aj autá na úsekoch pred priecestím */
  nadviaz(L, X) {
    const K = [], KK = new Map(), S = new Map(), kl = (x, z) => Math.floor(x / 3) + ',' + Math.floor(z / 3); for (const l of L) for (const e of [0, 1]) { const p = this.pt(l, e ? l.len : 0); K.push({ l, e, x: p.x, z: p.z, tx: p.tx * (e ? 1 : -1), tz: p.tz * (e ? 1 : -1) }); const k = K[K.length - 1], h = kl(k.x, k.z); k.n = K.length; (KK.get(l) || KK.set(l, []).get(l)).push(k); (S.get(h) || S.set(h, []).get(h)).push(k); } // smer von z úseku
    const okolo = (z) => { const o = []; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) o.push(...(S.get((Math.floor(z.x / 3) + a) + ',' + (Math.floor(z.z / 3) + b)) || [])); return o.sort((p, q) => p.n - q.n); };
    const Q = []; for (const l of L) for (const x of X.get(l)) for (const d of [1, -1]) Q.push({ l, G: x.G, d, D: d > 0 ? x.s : l.len - x.s, pr: x.st[d > 0 ? 0 : 1], za: x.st[d > 0 ? 1 : 0], v: new Set([l]) });
    while (Q.length) { const q = Q.pop(); if (q.D > 170) continue; const z = KK.get(q.l)[q.d > 0 ? 0 : 1]; for (const k of okolo(z)) { if (q.v.has(k.l) || Math.hypot(k.x - z.x, k.z - z.z) > 2.5 || k.tx * z.tx + k.tz * z.tz > -0.4) continue; const d = k.e ? 1 : -1; if (k.l.f.o && k.l.f.o !== d) continue; if (X.get(k.l).some((x) => x.G === q.G)) continue; X.get(k.l).push({ G: q.G, s: k.e ? k.l.len + q.D : -q.D, d, st: d > 0 ? [q.pr, q.za] : [q.za, q.pr] }); Q.push({ l: k.l, G: q.G, d, pr: q.pr, za: q.za, D: q.D + k.l.len, v: new Set([...q.v, k.l]) }); } }
  }

  /** zastávky z mapy: na ktorej ceste a v ktorom smere (sú vpravo od nej) */
  * zastavky(ts, L0) {
    const O = { Z: [], M: new Map() }; let t0 = performance.now(); for (const t of ts) for (const [x, z] of t.data.zastavky || []) { if (performance.now() - t0 > 1) { yield; t0 = performance.now(); } let b = null, D = 13; for (const l of L0) { if (l.k[0] < 8 || x < l.f.x0 - 13 || x > l.f.x1 + 13 || z < l.f.z0 - 13 || z > l.f.z1 + 13) continue; for (let i = 1; i < l.n; i++) { const x0 = l.g[2 * i - 2], z0 = l.g[2 * i - 1], dx = l.g[2 * i] - x0, dz = l.g[2 * i + 1] - z0, L2 = dx * dx + dz * dz || 1e-9, k = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / L2)), d = Math.hypot(x0 + dx * k - x, z0 + dz * k - z); if (d < D) { D = d; const L = Math.sqrt(L2), s = l.s[i - 1] + L * k, sd = -(x - x0) * dz + (z - z0) * dx > 0 ? 1 : -1, o = sirka(l.f) / 2 + 1.1; b = { l, s, d: l.f.o || sd, x: x0 + dx * k - dz / L * o * sd, z: z0 + dz * k + dx / L * o * sd, a: Math.atan2(-dz / L * sd, dx / L * sd), id: miesto(this.net, x, z) + ':' + (l.f.o || sd) }; } } } if (b && !O.Z.some((q) => Math.hypot(q.x - b.x, q.z - b.z) < 6)) { O.Z.push(b); (O.M.get(b.l) || O.M.set(b.l, []).get(b.l)).push(b); } }
    return O;
  }
  /** miesta pred stanicami, kde auto vyloží cestujúceho: S = [{ st, x, z }] (stred ľudí pred budovou) */
  predStanice(S) {
    const k = S.map((q) => q.st + ':' + Math.round(q.x)).join(); if (this.vyL === this.lines && this.vyK === k) return; this.vyL = this.lines; this.vyK = k;
    this.VY = []; for (const l of this.lines) l.vy = null; for (const q of S) { let b = null, D = 45; for (const l of this.lines) { if (l.k[0] > 16 || l.f.b || q.x < l.f.x0 - 45 || q.x > l.f.x1 + 45 || q.z < l.f.z0 - 45 || q.z > l.f.z1 + 45) continue; for (let i = 1; i < l.n; i++) { const x0 = l.g[2 * i - 2], z0 = l.g[2 * i - 1], dx = l.g[2 * i] - x0, dz = l.g[2 * i + 1] - z0, L2 = dx * dx + dz * dz || 1e-9, k = Math.max(0, Math.min(1, ((q.x - x0) * dx + (q.z - z0) * dz) / L2)), X = x0 + dx * k, Z = z0 + dz * k, d = Math.hypot(X - q.x, Z - q.z); if (d >= D) continue; const L = Math.sqrt(L2), s = l.s[i - 1] + L * k; if (s < 12 || s > l.len - 12 || l.x.some((x) => Math.abs(x.s - s) < 40)) continue; const sd = -(q.x - x0) * dz + (q.z - z0) * dx > 0 ? 1 : -1, o = sirka(l.f) / 2 + 0.6; D = d; b = { l, s, st: q.st, x: X - dz / L * o * sd, z: Z + dx / L * o * sd }; } } if (b && q.ok(b)) { this.VY.push(b); (b.l.vy = b.l.vy || []).push(b); } }
  }
  /** trasa, po ktorej sa dá prísť na miesto s cesty l v smere d: ide sa dozadu proti smeru jazdy, aspoň min a najviac max metrov; h = číslo jazdy (u všetkých hráčov vyjde to isté). Vráti { l, s, d, tr, D } alebo null */
  trasaK(l, s, d, min, max, h) {
    if (l.f.o && l.f.o !== d) return null; const tr = [], bol = new Set([l]); let L = l, dd = d, D = d > 0 ? s : l.len - s; while (D < max) {
      const p = this.pt(L, dd > 0 ? 0 : L.len), tx = p.tx * dd, tz = p.tz * dd; let n = null; for (const q of this.lines) { const f = q.f; if (bol.has(q) || p.x < f.x0 - 4 || p.x > f.x1 + 4 || p.z < f.z0 - 4 || p.z > f.z1 + 4) continue;
        for (let i = 1; i < q.n; i++) { const x0 = q.g[2 * i - 2], z0 = q.g[2 * i - 1], dx = q.g[2 * i] - x0, dz = q.g[2 * i + 1] - z0, W = Math.hypot(dx, dz) || 1e-9, k = Math.max(0, Math.min(1, ((p.x - x0) * dx + (p.z - z0) * dz) / (W * W))); if (Math.hypot(x0 + dx * k - p.x, z0 + dz * k - p.z) > 2.5) continue; const od = q.s[i - 1] + W * k;
          for (const e of [1, -1]) { if (f.o && f.o !== e) continue; const pred = e > 0 ? od : q.len - od, co = (dx / W * tx + dz / W * tz) * e; if (pred < 15 || co < -0.3) continue; const u = co + q.k[2] * 0.8 + Math.min(1, pred / 200) * 0.5 + nah(h, q.kl, e) * 0.4; if (!n || u > n.u) n = { u, q, e, od, pred, sm: dx / W * e * tz - dz / W * e * tx }; } } }
      if (!n) break; tr.unshift({ q: L, s: dd > 0 ? 0 : L.len, d: dd, od: n.od, sm: n.sm > 0.36 ? 1 : n.sm < -0.36 ? -1 : 0 }); L = n.q; dd = n.e; bol.add(L); D += n.pred; }
    if (D < min) return null; const zv = Math.max(0, D - max), konc = tr.length ? tr[0].od : s, dl = dd > 0 ? konc : L.len - konc, a = Math.min(dl - 5, zv + 1); return { l: L, s: dd > 0 ? a : L.len - a, d: dd, tr, D: D - zv };
  }
  /** najbližšie miesto na ceste k bodu: { l, s, x, z, D }; ok = ktoré cesty sa rátajú */
  naCeste(x, z, max, ok) { let b = null, D = max; for (const l of this.lines) { const f = l.f; if (f.b || (ok && !ok(l)) || x < f.x0 - D || x > f.x1 + D || z < f.z0 - D || z > f.z1 + D) continue; for (let i = 1; i < l.n; i++) { const x0 = l.g[2 * i - 2], z0 = l.g[2 * i - 1], dx = l.g[2 * i] - x0, dz = l.g[2 * i + 1] - z0, W = Math.hypot(dx, dz) || 1e-9, k = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (W * W))), d = Math.hypot(x0 + dx * k - x, z0 + dz * k - z); if (d < D) { D = d; b = { l, s: l.s[i - 1] + W * k, x: x0 + dx * k, z: z0 + dz * k, tx: dx / W, tz: dz / W, D: d }; } } } return b; }
  /** vozidlo druhu k príde na miesto s cesty l v smere d; pri mieste (o.pred metrov pred ním) sa zavolá o.f(auto). Vráti auto alebo null, keď sa tam nemá kadiaľ dostať alebo by sa zjavilo pred hráčom */
  prid(k, l, s, d, h, cam, o) {
    const t = this.trasaK(l, s, d, o.min ?? 160, o.max ?? 600, h); if (!t) return null; const p = this.pt(t.l, t.s); if (Math.hypot(p.x - cam.x, p.z - cam.z) < (o.vidno ?? 180) || this.plno(p.x, p.z, 10)) return null;
    const c = this.spawn(null, t.l, t.s, t.d, undefined, h, { ...this.vlastnosti(t.l, h, k), ...o.V }); c.tr = t.tr; c.ciel = { l, s, d, pred: o.pred || 0, f: o.f }; c.maj = o.maj; c.vyj = o.maj; c.D = t.D; return c;
  }
  hop(c) { const n = c.nx && this.LS.has(c.nx.q) ? c.nx : this.dalsia(c); c.nx = undefined; c.hn++; if (c.tr && c.tr.length) c.tr.shift(); if (!n) { if (c.l.f.o) return false; c.d = -c.d; c.s = Math.max(0, Math.min(c.l.len, c.s)); return true; } c.l = n.q; c.s = n.s; c.d = n.d; c.turn = n.sm ? 1 : 0; /* rovno na ďalší úsek tej istej cesty sa nespomaľuje */ if (c.l.kr && !(c.tr && c.tr.length)) this.vyjazd(c); return true; }
  /** na uzavretom kruhovom objazde si auto hneď vyberie výjazd; inak by odbočilo až tam, kde sa čiara končí, a objazd by sa zaplnil */
  vyjazd(c) {
    const l = c.l, n = l.n; if (Math.hypot(l.g[0] - l.g[2 * n - 2], l.g[1] - l.g[2 * n - 1]) > 3) return;
    if (l.vjL !== this.lines) { l.vjL = this.lines; l.vj = []; for (const q of this.lines) { if (q === l || q.f.x0 > l.f.x1 + 3 || q.f.x1 < l.f.x0 - 3 || q.f.z0 > l.f.z1 + 3 || q.f.z1 < l.f.z0 - 3) continue; for (const d of [1, -1]) { if (q.f.o && q.f.o !== d) continue; const k = d > 0 ? 0 : 2 * q.n - 2, b = this.naCeste(q.g[k], q.g[k + 1], 3, (w) => w === l); if (b) l.vj.push({ q, s: d > 0 ? 0 : q.len, d, od: b.s }); } } }
    let b = null, B = -99; for (const v of l.vj) { const D = ((v.od - c.s) * c.d + l.len) % l.len; if (D < 8 || D > l.len - 5) continue; const u = nah(c.h, c.hn, v.q.kl, v.d) * 0.9 + v.q.k[2] * 0.15 - (DRUHY[c.k].l > 5.7 && v.q.k[0] < 12 ? 2 : 0); if (u > B) { B = u; b = v; } } if (!b) return;
    c.tr = [{ ...b, sm: 1 }]; if ((b.od - c.s) * c.d < 0) c.tr.unshift({ q: l, s: c.d > 0 ? 0 : l.len, d: c.d, od: c.d > 0 ? l.len : 0, sm: 0 });
  }
  dalsia(c, lim = 5) { // koniec cesty: nadviazať na ďalšiu; keď medzi nimi chýba krátky kúsok, pokračuje sa rovno na cestu do 17 m
    if (c.tr && c.tr.length && this.LS.has(c.tr[0].q)) return c.tr[0];
    const l = c.l, p = this.pt(l, c.d > 0 ? l.len : 0), fx = p.tx * c.d, fz = p.tz * c.d; let best = null;
    for (const q of this.lines) { if (q === l && l.len < 60) continue; const f = q.f; if (p.x < f.x0 - lim - 1 || p.x > f.x1 + lim + 1 || p.z < f.z0 - lim - 1 || p.z > f.z1 + lim + 1) continue; for (let i = 1; i < q.n; i++) { const x0 = q.g[2 * i - 2], z0 = q.g[2 * i - 1], dx = q.g[2 * i] - x0, dz = q.g[2 * i + 1] - z0, L = Math.hypot(dx, dz) || 1e-9, k = Math.max(0, Math.min(1, ((p.x - x0) * dx + (p.z - z0) * dz) / (L * L))), D = Math.hypot(x0 + dx * k - p.x, z0 + dz * k - p.z); if (D > lim || (lim > 5 && (x0 + dx * k - p.x) * fx + (z0 + dz * k - p.z) * fz < D * 0.7)) continue; const s = q.s[i - 1] + L * k; if ((f.b === 'bridge') !== (l.f.b === 'bridge') && ((D > 2.5 && lim < 6) || (f.b === 'bridge' ? s > 12 && s < q.len - 12 : false))) continue; /* z cesty popod most sa naň neodbočuje */ for (const d of [1, -1]) { if (q.f.o && q.f.o !== d) continue; if (q === l && Math.abs(s - (c.d > 0 ? l.len : 0)) < 8) continue; if (d > 0 ? s > q.len - 6 : s < 6) continue; const co = (dx / L * fx + dz / L * fz) * d; if (co < (lim > 5 ? 0.6 : -0.5)) continue; const sc = co + nah(c.h, c.hn, q.kl, d) * 0.9 + q.k[2] * (c.maj ? 0.5 : 0.15) - D * 0.1 - (DRUHY[c.k].l > 5.7 && c.k !== 17 && c.k !== 22 ? (q.k[0] < 7 ? 3 : q.k[0] < 12 ? 1.2 : 0) : 0) + (c.G && c.G.closed && q.x.some((x) => x.G === c.G && (!x.d || x.d === d)) ? 3 : 0); if (!best || sc > best.sc) best = { sc, q, s, d }; } } }
    if (!best) return lim > 5 || !l.f.o ? null : this.dalsia(c, 17); const o = this.pt(best.q, best.s), b = (-o.tx * fz + o.tz * fx) * best.d; best.sm = b > 0.36 ? 1 : b < -0.36 ? -1 : 0; return best;
  }
  ground(c, p, os) { // výška cesty: most, priecestie alebo terén; os = bod v osi cesty pre kraj mosta
    const f = c.l.f, o = os || p; let y = this.land.mosty.auto(o, p.x, p.z); if (y === null && f.b === 'bridge') { y = this.land.mosty.vyska(f, p.x, p.z); if (os) y = y ?? this.land.mosty.vyska(f, os.x, os.z); if (y === null && c.l.len > 8) return null; /* most tu nie je nakreslený: auto radšej nevidno, než by išlo popod */ } if (y === null) { y = this.land.y(p.x, p.z, null); if (y !== null) y = vPodjazdeAuto(c.l, c.s, y, this.land, p.x, p.z); }
    if (y === null) return null; for (const x of c.l.x) { const d = c.s - x.s; if (Math.abs(d) > 26) continue; const r = vyskaCesty(x.G.m, this.land, p.x, p.z)[0]; if (r > y) y = r; } return y + 0.02;
  }

  /** koľko metrov ostáva po tejto ceste: do jej konca alebo do miesta, kde vozidlo s cieľom odbočí */
  zvysok(c) { const o = c.tr && c.tr.length ? c.tr[0].od : undefined; return o === undefined ? (c.d > 0 ? c.l.len - c.s : c.s) : (o - c.s) * c.d; }
  /** čo je pred autom: iné autá na nadväzujúcej ceste, križovatka s prednosťou a ľudia na ceste; vráti [voľná vzdialenosť, rýchlosť prekážky] */
  vpredu(c, ludia, dt) {
    if (c.a === null || c.x === undefined) return null; const fx = -Math.sin(c.a), fz = -Math.cos(c.a), Lc = pred(c.k), dos = Math.min(110, Math.max(15, c.v * 3)) + Lc, zv = this.zvysok(c), nx = c.nx; let gap = 1e9, vL = 0, cak = 0; c.pe = c.opa = 0;
    if (c.sto2 > 14 && !(c.G && c.G.closed)) { c.cez = 5; c.sto2 = 0; } if (c.sto3 > 22) { c.sto3 = 0; if (!this.groups.some((g) => g.closed && Math.hypot(g.x - c.x, g.z - c.z) < 250)) c.cez = 5; } if (c.cez > 0) c.cez -= dt; // križovatka sa zasekla (každý čaká na každého): najdlhšie čakajúci prejde
    const sx = Math.floor(c.x / 125), sz = Math.floor(c.z / 125); for (let i = sx - 1; i <= sx + 1; i++) for (let j = sz - 1; j <= sz + 1; j++) for (const o of this.sus.get(i * 1e5 + j) || []) {
      if (c.cez > 0 && (o.l !== c.l || o.d !== c.d)) continue; if (o === c || o.dead || o.a === null || o.x === undefined) continue; const dx = o.x - c.x, dz = o.z - c.z; if (dx > 125 || dx < -125 || dz > 125 || dz < -125 || Math.abs(o.y - c.y) > 3) continue; const a = dx * fx + dz * fz;
      if (c.maj && (o.us > 0.5 || (c.vyj && !o.maj && o.v < 0.6 && c.us > 0.6))) continue; if (o.maj && c.us > 0.4) continue; // zásahové vozidlo obchádza autá, ktoré mu uhli
      if (nx && zv < 22 && !c.maj) { // zaradenie na ďalšiu cestu: za auto, ktoré na ňu ide skôr, a nie pred auto, ktoré po nej prichádza
        if (o.l === nx.q && o.d === nx.d) { const m = (o.s - nx.s) * nx.d; if (m >= 0 && m < 45) { const g = zv + m - zad(o.k) - Lc; if (g < gap) { gap = Math.max(0, g); vL = o.v; } } else if (m < 0 && m > -(pred(o.k) + 5 + o.v * 2) && o.v > 0.5 && !(c.cak < 0)) { if (zv - 1 < gap) { gap = Math.max(0, zv - 1); vL = 0; cak = 1; } } }
        else if (o.nx && o.nx.q === nx.q && o.nx.d === nx.d && Math.abs(o.nx.s - nx.s) < 12 /* vchádzajú na tom istom mieste, nie z druhej strany kruhového objazdu */ && (o.l !== c.l || o.d !== c.d)) { const zo = o.d > 0 ? o.l.len - o.s : o.s; if (zo < zv || (zo === zv && this.cars.indexOf(o) < this.cars.indexOf(c))) { const g = zv - zo - zad(o.k) - Lc; if (g < 14 && Math.max(0, g) < gap) { gap = Math.max(0, g); vL = o.v; } } } }
      if (a < -20 || a > dos + 15) continue;
      const b = -dx * fz + dz * fx, ox = -Math.sin(o.a), oz = -Math.cos(o.a), co = fx * ox + fz * oz, Lo = zad(o.k), Po = pred(o.k); if (co > 0.6) { if (a > 0 && Math.abs(b) < 1.4 && (o.zr || o.l !== c.l || o.d !== c.d) && a < dos) { const g = a - Lc - Lo; if (g < gap) { gap = Math.max(0, g); vL = o.v * co; } } continue; } if (co < -0.6) { if (nx && nx.sm < 0 && zv < 14 && zv > 1 && a > 0 && a < 12 + o.v * 3 && Math.abs(b) < 4.5 && o.v > 1 && !(c.cak < 0) && zv < gap) { gap = zv; vL = 0; cak = 1; } continue; } // odbočenie vľavo: protiidúci má prednosť
      const si = fx * oz - fz * ox, t = (dx * oz - dz * ox) / si, u = (dx * fz - dz * fx) / si; if (t < Lc + 1.2 || t > dos || u < -Lo - 1 || u > Po + Math.max(6, o.v * 2.4)) continue; const v = u < Po + 0.9; /* stojí alebo prechádza cez moju dráhu */ if (!v && o.v < 0.5) continue;
      if (!v) { const rc = c.l.k[0] - (c.sm ? 0.1 : 0) + (c.l.kr ? 99 : 0), ro = o.l.k[0] - (o.sm ? 0.1 : 0) + (o.l.kr ? 99 : 0); /* na kruhovom objazde má prednosť ten, kto po ňom ide */ if (c.maj || (!o.maj && (rc > ro || (rc === ro && b <= 0) || c.cak < 0))) continue; } const g = t - Lc - 2.1; if (g < gap) { gap = Math.max(0, g); vL = 0; cak = 1; }
    }
    for (const q of ludia) { const dx = q.x - c.x, dz = q.z - c.z, a = dx * fx + dz * fz, bo = Math.abs(-dx * fz + dz * fx); if (a < 0.5 || a > dos || Math.abs(q.y - c.y) > 2.5) continue; if (bo > 1.45) { if (q.pesi && bo < 2.8 && a < 24) c.opa = 1; continue; } if (q.pesi && a < Lc + 9) c.pe = 1; /* hráč stojí v ceste */ const g = a - Lc - 1.4; if (g < gap) { gap = Math.max(0, g); vL = 0; cak = 1; } }
    if ((c.cak || 0) < 0) c.cak = Math.min(0, c.cak + dt); else if (cak && c.v < 0.4) { c.cak = (c.cak || 0) + dt; c.sto2 = (c.sto2 || 0) + dt; if (c.cak > 9) c.cak = -5; } else c.cak = 0; // keď čakajú všetci na všetkých, niekto po chvíli prejde
    c.sto3 = c.v < 0.3 && gap < 3 && vL < 0.5 && !c.pe ? (c.sto3 || 0) + dt : 0; /* stojí za autom z inej cesty */
    return gap < 1e8 ? [gap, vL] : null;
  }

  /** na priecestí g uviazne auto priamo na koľaji m; vráti ho alebo null */
  uviazni(g, m, cam) {
    const v = []; for (const l of this.lines) for (const x of l.x) if (x.G === g && !x.d && x.s > 1 && x.s < l.len - 1) v.push([l, x]); if (!v.length) return null; const [l, x] = v[Math.random() * v.length | 0], p0 = this.pt(l, 0), sg = (p0.x - g.x) * g.u[0] + (p0.z - g.z) * g.u[1] > 0 ? -1 : 1, s = Math.max(0.5, Math.min(l.len - 0.5, x.s + sg * ((m.x - g.x) * g.u[0] + (m.z - g.z) * g.u[1]))), p = this.pt(l, s);
    for (const q of this.cars) if (!q.dead && Math.hypot((q.x ?? q.sx) - p.x, (q.z ?? q.sz) - p.z) < 9) q.dead = true; const n = this.cars.length; this.spawn(cam, l, s, Math.random() < 0.5 ? 1 : -1, 0); const c = this.cars[n]; if (!c) return null; if (TAH[c.k] || c.k === 11 || c.k === BIC) c.k = 5; c.stuck = 1; return c;
  }
  /** miesto na ceste asi 9 m od bodu a ďalej od koľají: { x, z, S = smer preč od bodu } alebo null */
  priCeste(x, z, od = 9) {
    let n = null; const p = {}; for (const l of this.lines) { if (l.f.b === 'bridge' || l.f.b === 'tunnel' || l.len < 30) continue; for (let s = 0; s <= l.len; s += 4) { this.pt(l, s, p); const d = Math.hypot(p.x - x, p.z - z); if (d < 16 && (!n || d < n.d)) n = { d, l, s }; } } if (!n) return null; const M = []; for (const k of [1, -1]) { const s = n.s + k * od; if (s < 0 || s > n.l.len) continue; this.pt(n.l, s, p); M.push({ x: p.x, z: p.z, S: [p.tx * k, p.tz * k], l: n.l, s, d: -k, v: this.net.near(p.x, p.z, 30) + this.net.near(p.x + p.tx * k * 25, p.z + p.tz * k * 25, 30) }); } M.sort((a, b) => b.v - a.v); return M[0] && this.net.near(M[0].x, M[0].z, 8) > 5 ? M[0] : null;
  }
  /** cyklistu auto obíde, len keď v protismere nič nejde a nie je pred križovatkou ani priecestím; inak ide za ním */
  predbieha(c, L, i, by, dt) {
    let ciel = 0, P = null; const l = c.l; for (let j = i - 1; j >= 0 && !ciel; j--) { if (!pomaly(L[j])) continue; const D = (L[j].s - c.s) * c.d; if (D > 16 + c.v * 2.2) break; if (L[j].k !== BIC && !(c.pre > 0) && (D < 20 || c.v < 3)) break; /* k stojacemu autu prišiel príliš blízko, počká zaň */ ciel = 1; P = L[j]; } if (!ciel && c.pre > 0) for (let j = i + 1; j < L.length && !ciel; j++) if (pomaly(L[j]) && (c.s - L[j].s) * c.d < zad(c.k) + (L[j].k === BIC ? 2.5 : 6.5)) { ciel = 2; P = L[j]; } if (P) c.prs = P.k === BIC ? 2.25 : 3.05;
    if (ciel === 1 && !(c.pre > 0.5)) { const zv = this.zvysok(c); if (zv < 45 || l.x.some((x) => { const d = (x.s - c.s) * c.d; return d > -10 && d < 55; })) ciel = 0; else if (!l.f.o) for (const o of by.get(l.id * 2 + (c.d > 0 ? 0 : 1)) || []) { const d = (o.s - c.s) * c.d; if (o.k !== BIC && d > -6 && d < 45 + (Math.max(c.v, l.k[0] * 0.85) + Math.max(o.v, l.k[0] * 0.85)) * 5) { ciel = 0; break; } } }
    c.pre = Math.max(0, Math.min(1, (c.pre || 0) + (ciel ? 1 : -1) * dt * Math.min(0.8, (c.prs > 3 ? 0 : 0.1) + c.v * 0.12)));
  }
  /** jazdec na bicykli; kreslí ho Cestujuci, šliape podľa prejdenej dráhy */
  jazdec(c) { if (!this.vzhlad) return; const q = c.jaz || (c.jaz = { ...this.vzhlad(cislo(c.h, 31)), h: c.h, typ: 4, w: 0 }); q.fl &= ~2; q.x = c.x; q.y = c.y + 0.01; q.z = c.z; q.a = c.a; q.w = c.p || 0; /* jazdec sa nakláňa do kopca s bicyklom */ q.f = (c.ro || 0) / 0.73 - 1.5708; this.jazdci.push(q); }
  priecestieBlizko(b) { return b.l.x.some((x) => Math.abs(x.s - b.s) < 16); }
  pol(k) { return pred(k); }
  /** vlak zrazil auto: odletí, dopadne, došmýka sa a ostane stáť vedľa trate */
  zraz(c, vx, vz, vy, bok) { c.zr = { vx, vy, vz, w: (1.5 + Math.abs(cislo(c.h || 1, 81)) % 997 / 498.5) * bok, n: (Math.abs(cislo(c.h || 1, 82)) % 997 / 997 - 0.5) * 1.6, t: 0 }; c.v = 0; c.sm = 0; c.brz = false; }
  let(c, dt) {
    const z = c.zr; z.t += dt; const y = this.land.y(c.x, c.z, c.y) + 0.02; if (z.stoji) { if (z.t > 300 && !z.drz) c.dead = true; return; } z.vy -= 9.8 * dt; c.x += z.vx * dt; c.z += z.vz * dt; c.y += z.vy * dt; c.a += z.w * dt; c.r = (c.r || 0) + z.n * dt; if (c.y <= y) { c.y = y; if (z.vy < -2) z.vy = -z.vy * 0.25; else z.vy = 0; const t = Math.exp(-dt * 2.6); z.vx *= t; z.vz *= t; z.w *= t; z.n *= t; c.r *= Math.exp(-dt * 3); if (Math.hypot(z.vx, z.vz) < 0.25) z.stoji = 1; }
  }
  /** náves alebo príves ide za hákom a v zákrute reže oblúk ako naozaj */
  naves(c, dt) {
    const t = TAH[c.k], n = c.nav || (c.nav = { k: t.k, a: c.a, r: 0, p: 0 }), hx = c.x + Math.sin(c.a) * t.hak, hz = c.z + Math.cos(c.a) * t.hak, hy = c.y - Math.sin(c.p || 0) * t.hak; let e = c.a - n.a; while (e > Math.PI) e -= 6.283185; while (e < -Math.PI) e += 6.283185; e = Math.max(-1.3, Math.min(1.3, e)); n.a = c.a - e + Math.sin(e) * Math.min(1, c.v * dt / t.os); const sx = -Math.sin(n.a), sz = -Math.cos(n.a); n.x = hx - sx * t.stred; n.z = hz - sz * t.stred; const q = this._q || (this._q = {}); q.x = hx - sx * t.os; q.z = hz - sz * t.os; q.tx = sx; q.tz = sz; const m = this.land.mosty.kolo(q.x, q.z, c.y + 0.6, sx, sz), y = (m && m.y) ?? this.land.y(q.x, q.z, null) ?? c.y, yk = Math.abs(y - c.y) < 2.5 ? y : c.y; n.yz = n.yz === undefined ? yk : n.yz + (yk - n.yz) * Math.min(1, dt * 8); n.p = Math.atan2(hy - n.yz, t.os); n.y = hy - Math.sin(n.p) * t.stred; n.r = c.r || 0; n.c = c.nc; n.ro = c.ro; n.brz = c.brz; n.sm = c.sm; return n;
  }

  /** auto stojí na štyroch kolesách: výška, sklon do kopca aj bočný náklon presne podľa cesty pod ním */
  poloz(c, p, y, cam, j, dt) {
    const blizko = Math.hypot(c.x - cam.x, c.z - cam.z) < 600; if (!blizko) { c.y += (y - c.y) * j; c.p = c.r = 0; c.kol = 0; return; }
    if (c.kol && (c.vd & 3) && !c.maj && Math.hypot(c.x - cam.x, c.z - cam.z) > 130) { c.y += (y - c.y) * (1 - Math.exp(-dt * 18)); return; } // ďalej od hráča sa náklon počíta len v každej štvrtej snímke
    const B = DRUHY[c.k].l * 0.31, S = c.k === BIC ? 0.12 : 0.78, sx = -Math.sin(c.a), sz = -Math.cos(c.a), q = this._q || (this._q = {}), h = (a, b) => { q.x = c.x + sx * a - sz * b; q.z = c.z + sz * a + sx * b; return this.ground(c, q, p) ?? y; };
    const A = h(B, -S), D = h(B, S), E = h(-B, -S), F = h(-B, S), Y = (A + D + E + F) / 4, P = Math.atan2((A + D - E - F) / 2, 2 * B), R = Math.atan2((D + F - A - E) / 2, 2 * S), k = c.kol ? 1 - Math.exp(-dt * 18) : 1; c.kol = 1; // krátke tlmenie ako pruženie
    c.y += (Y - c.y) * k; c.p = (c.p || 0) + (Math.max(-0.35, Math.min(0.35, P)) - (c.p || 0)) * k; c.r = (c.r || 0) + (Math.max(-0.25, Math.min(0.25, R)) + (c.k === 11 ? Math.max(-0.55, Math.min(0.55, (c.yr || 0) * c.v / 9.8)) : 0) - (c.r || 0)) * (c.k === 11 ? Math.min(k, dt * 5) : k); // motorka sa v zákrute nakláňa
  }

  /** pred vozidlom s majákmi autá spomalia a zídu ku kraju, ono ide stredom cesty */
  uhni(dt, cam) {
    const Mj = this.cars.filter((c) => c.maj && !c.dead && !c.zr && c.x !== undefined && c.a !== null); let D = 1e9; this.mj = null; for (const m of Mj) { m.pri = 0; const d = cam ? Math.hypot(m.x - cam.x, m.z - cam.z) : 0; if (d < D) { D = d; this.mj = m; } }
    for (const c of this.cars) { c.uv = 0; if (c.maj || c.zr || c.x === undefined || c.a === null) continue; let ciel = 0;
      for (const m of Mj) { const dx = c.x - m.x, dz = c.z - m.z, fx = -Math.sin(m.a), fz = -Math.cos(m.a), a = dx * fx + dz * fz; if (a > -8 && a < 85 && Math.abs(-dx * fz + dz * fx) < 11 && Math.abs(c.y - m.y) < 3 && Math.abs(Math.cos(c.a - m.a)) > 0.7) { ciel = 1; c.uv = Math.cos(c.a - m.a) > 0 ? ((c.us || 0) > 0.6 ? 3 : 5) : 7; if (a < 55) m.pri = 1; } }
      if (ciel || c.us) c.us = Math.max(0, Math.min(1, (c.us || 0) + (ciel ? 1 : -1) * dt * Math.min(0.9, c.v * 0.22))); } // stojace auto nabok neuhne
    for (const m of Mj) { m.us = Math.max(0, Math.min(1, (m.us || 0) + (m.pri ? 1 : -1) * dt * Math.min(0.9, m.v * 0.15))); if (m.pri) m.uv = 14; }
  }
  /** hod = hodina, ludia = chodci, na ktorých autá dávajú pozor */
  update(cam, tr, dt, night, hod = 12, ludia = [], pohlad = null, dazd = false) {
    this.t += dt; this.hod = hod; this.crossings(); this.roads(cam); this.guard(tr, cam, dt); if (!this.lines.length) { this.fl.clear(); return; }
    const T = this.plan.cas(), po = this.hodina(hod) * Math.min(this.podiel, stupne(this.max / Math.max(1, this.vaha))); this.chce = Math.round(this.vaha * po); this.plan.update(cam, po * 1.2 /* časť áut z oblasti odíde */);
    if (this.cars.length > this.chce + 3 && (this.tU = (this.tU || 0) - dt) <= 0) { this.tU = 0.5; const c = this.cars.find((q) => !q.ciel && (!q.pl || this.cars.length > this.max + 40) && q.x !== undefined && !q.stuck && !(q.G && q.G.closed) && Math.hypot(q.x - cam.x, q.z - cam.z) > 550); if (c) c.dead = true; } this.uhni(dt, cam);
    const L2 = ludia.filter((q) => (q.pesi || !q.skry) && /* hráč má skry ako funkciu */ Math.hypot(q.x - cam.x, q.z - cam.z) < 700); const by = new Map(); for (const c of this.cars) { if (c.zr) continue; const k = c.l.id * 2 + (c.d > 0 ? 1 : 0); if (!by.has(k)) by.set(k, []); by.get(k).push(c); } const p = {}, q = {};
    for (const L of by.values()) L.sort((a, b) => (b.s - a.s) * a.d);
    { const M = this.sus = new Map(); for (const o of this.cars) { if (o.dead || o.a === null || o.x === undefined) continue; const k = Math.floor(o.x / 125) * 1e5 + Math.floor(o.z / 125), q = M.get(k); if (q) q.push(o); else M.set(k, [o]); } } /* autá po štvorcoch 125 m: každé sa pozerá len na susedné */
    for (const L of by.values()) for (let i = 0; i < L.length; i++) { const c = L[i], l = c.l; if (c.stuck || c.vonku /* šofér čaká vedľa auta, src/reakcie.js */) { c.v = 0; c.brz = true; c.sm = 1; continue; } let gap = 1e9, vL = 0; let ia = i - 1; if (c.k === BIC) while (ia >= 0 && L[ia].pre > 0.3) ia--; else this.predbieha(c, L, i, by, dt); if (c.pre > 0) while (ia >= 0 && pomaly(L[ia]) && (c.pre > 0.7 || (L[ia].s - c.s) * c.d > (L[ia].k === BIC ? 11 : 17))) ia--; if (c.maj) while (ia >= 0 && (L[ia].us > 0.5 || (c.vyj && !L[ia].maj && L[ia].v < 0.6))) ia--; if (ia >= 0) { const a = L[ia]; gap = (a.s - c.s) * c.d - zad(a.k) - pred(c.k); vL = a.v; }
      const zavory = (x, D, sd) => { if (c.vyj && c.ciel && this.uz && Math.hypot(x.G.x - this.uz.x, x.G.z - this.uz.z) < 45) return; const g = x.G, st = x.st[sd > 0 ? 0 : 1], za = x.st[sd > 0 ? 1 : 0] /* za koľajami */, d = D - st - 1.8 - pred(c.k); if (d < -3 || d > gap) return;
        const uz = this.uz && Math.hypot(g.x - this.uz.x, g.z - this.uz.z) < 45; if (g.closed || uz) { if (!g.bar && !uz) { if (c.nep === undefined) c.nep = !c.maj && c.k !== BIC && nah(c.h, 21) < 0.03 && !g.pomaly; if (c.nep) return; } /* pri priecestí bez závor sa občas nájde nepozorný vodič */ if (c.v * c.v / 12 > d + 1.5) return; /* už nezastaví, prejde pred závorou */ gap = Math.max(0, d); vL = 0; } else if (d < 30 && gap < 1e8 && vL < 3 && gap < d + st + za + 3.6 + zad(c.k) + pred(c.k)) { gap = Math.max(0, d); vL = 0; } }; // za koľajami nie je miesto: na priecestie sa nevchádza
      for (const x of l.x) if (!x.d || x.d === c.d) zavory(x, (x.s - c.s) * c.d, c.d); if (c.nx && c.nx.q.x) { const q = c.nx, z = this.zvysok(c); if (z < 60) for (const x of q.q.x) if ((!x.d || x.d === q.d) && (x.s - q.s) * q.d > 0 && !l.x.some((y) => y.G === x.G && (!y.d || y.d === c.d))) zavory(x, z + (x.s - q.s) * q.d, q.d); } // priecestie hneď za odbočením
      const zv = this.zvysok(c), bl = c.x !== undefined && Math.hypot(c.x - cam.x, c.z - cam.z) < 620; if (zv < 60 && c.nx === undefined) c.nx = this.dalsia(c); if (c.turn <= 0 || c.turn === undefined) c.sm = c.nx && zv < 45 ? c.nx.sm : 0;
      { let p = c.vp; const dal = c.x !== undefined && c.vt < 0.09 && Math.abs(c.x - cam.x) + Math.abs(c.z - cam.z) > 320; /* ďaleké auto sa pozerá pred seba asi 10-krát za sekundu, medzitým sa len rátá, o koľko sa priblížilo */ c.vt = (c.vt || 0) + dt; if (dal && p !== undefined) { if (p) p[0] = Math.max(0, p[0] - Math.max(0, c.v - p[1]) * dt); } else { p = c.vp = this.vpredu(c, L2, c.vt); c.vt = 0; } if (p && p[0] < gap) [gap, vL] = p; }
      if (c.nx === null && bl && !l.f.o) { /* na jednosmernej ceste by auto na konci ostalo stáť a za ním celá kolóna, preto odíde */ if (zv + 1.5 < gap) { gap = zv + 1.5; vL = 0; } if (zv < 6 && c.v < 0.5 && !l.f.o) { c.d = -c.d; c.hn++; c.nx = undefined; c.ot = 3; c.v = 0; continue; } } // slepá cesta: auto sa otočí
      if (c.k === 4 && l.z) for (const z of l.z) { const d = (z.s - c.s) * c.d; if (z.d !== c.d || c.zst === z.id || d < -3) continue; if (d + 2.4 < gap) { gap = Math.max(0, d + 2.4); vL = 0; } if (d < 2.5 && c.v < 0.5) { c.sto = (c.sto || 0) + dt; z.bus = c; if (c.sto > 11) { c.zst = z.id; c.sto = 0; z.bus = null; } } } // autobus na zastávke
      if (c.k === 17 && zber(l)) { const u = 48, f = nah(l.kl, 61) * u, e = c.d > 0 ? Math.ceil((c.s - f) / u - 0.02) : Math.floor((c.s - f) / u + 0.02), z = f + e * u, d = (z - c.s) * c.d, id = l.kl + ':' + e + c.d; if (c.zst !== id && z > 14 && z < l.len - 14 && !l.x.some((x) => Math.abs(x.s - z) < 30)) { if (d + 2.4 < gap) { gap = Math.max(0, d + 2.4); vL = 0; } if (d < 3 && c.v < 0.4) { c.sto = (c.sto || 0) + dt; if (c.sto > 8 && !L.some((o) => o.pre > 0 && Math.abs(o.s - c.s) < 32)) { c.zst = id; c.sto = 0; } } } } // smetiari stoja každých 48 m a nepohnú sa, kým ich niekto obchádza
      if (l.vy && c.k < 13 && c.k !== 11 && c.k !== 4 && c.k !== 9 && c.k !== 12) for (const z of l.vy) { const d = (z.s - c.s) * c.d; if (d > 60 || d < -3 || c.vyl === z.st) continue; if (c.vyc === undefined) c.vyc = nah(c.h, c.hn, 22) < 0.3 && this.t - (z.t || -99) > 25 && z.chce; if (!c.vyc) continue; if (d + 1.5 < gap) { gap = Math.max(0, d + 1.5); vL = 0; } if (d < 3 && c.v < 0.4) { if (!c.vys) { c.vys = 0.001; z.t = this.t; } const p0 = c.vys; c.vys += dt; if (p0 < 1.6 && c.vys >= 1.6) z.von = (z.von || 0) + 1; if (c.vys > 5.5) { c.vyl = z.st; c.vys = 0; c.vyc = undefined; } } } // auto privezie človeka na stanicu
      let v0 = Math.min(DRUHY[c.k].v || 99, l.k[0] * c.f) * (c.turn > 0 ? 0.45 : 1); if (c.nx && c.nx.sm && zv < 45) v0 = Math.min(v0, 4.5 + zv * 0.3); v0 = Math.min(v0, this.zakruta(l, c.s, c.d)); if (c.nx && zv < 60) { const q = c.nx; v0 = Math.min(v0, Math.sqrt(Math.min(q.q.k[0] * c.f, this.zakruta(q.q, q.s, q.d)) ** 2 + 3.6 * Math.max(0, zv))); } /* pomalšia cesta alebo zákruta hneď za koncom úseku */ if (c.opa) v0 = Math.min(v0, 6.5); if (c.pl) v0 *= this.plan.tempo(c, dt, T); if (c.uv) v0 = Math.min(v0, c.uv); if (c.ciel && !c.maj && c.l === c.ciel.l && !(c.tr && c.tr.length)) v0 = Math.min(v0, 3 + Math.max(0, (c.ciel.s - c.s) * c.d) * 0.3); if (c.ot > 0) { c.ot -= dt; v0 = 0.3; }
      const st = 2 + c.v * 1.2 + c.v * (c.v - vL) / 4.5, a = Math.max(c.maj ? -4 : -2.4, 1.7 * (1 - (c.v / v0) ** 4)) /* pred zákrutou a pomalšou cestou brzdí mierne */ - 1.7 * (gap < 200 ? (Math.max(2, st) / Math.max(0.3, gap)) ** 2 : 0); c.v = Math.min(gap < 1e8 ? Math.max(0, gap - 0.3) / Math.max(dt, 0.001) : 99, Math.max(0, c.v + Math.max(-7.5, a) * dt)); if (c.sto2 > 45 && c.x !== undefined && Math.hypot(c.x - cam.x, c.z - cam.z) > 130) c.dead = true; if (c.v > 2) c.sto2 = 0; c.ro = (c.ro || 0) + c.v * dt; c.tb = a < -0.9 || c.v < 0.35 ? 0.3 : (c.tb || 0) - dt; c.brz = c.tb > 0; if (c.turn > 0) c.turn -= dt * 0.6; c.s += c.v * c.d * dt; if (c.ciel && c.l === c.ciel.l && !(c.tr && c.tr.length) && (c.ciel.s - c.s) * c.d <= c.ciel.pred + 0.3) { const q = c.ciel; c.ciel = null; q.f(c); if (c.dead) continue; } if (c.s > l.len || c.s < 0 || (c.tr && c.tr.length && zv <= 0)) { if (!this.hop(c)) c.dead = true; } }
    let zvuk = 0; const vis = []; this.jazdci = []; for (const c of this.cars) { if (c.dead) continue; if (c.zr) { this.let(c, dt); if (Math.hypot(c.x - cam.x, c.z - cam.z) > 1300) c.dead = true; else { if (!this.vrak || !this.vrak(c)) vis.push(c); if (TAH[c.k] && c.nav) vis.push(this.naves(c, dt)); } continue; } const bz = c.x !== undefined && Math.abs(c.x - cam.x) + Math.abs(c.z - cam.z) < 600; this[bz ? 'ptPlynulo' : 'pt'](c.l, Math.max(0, Math.min(c.l.len, c.s)), p); if (!this.inside(p.x, p.z, 1.15)) { c.dead = true; if (c.pl) c.pl.st = 3; /* v pláne ide ďalej a môže sa vrátiť */ continue; } if (c.pl && this.plan.koniec(c, T, Math.hypot(p.x - cam.x, p.z - cam.z))) { c.dead = true; continue; }
      const o0 = c.l.f.o && c.l.k[1] < 2 ? 0 : c.l.k[1] * (c.l.f.o ? c.lp : 1), o = (c.maj ? 0 : this.odKolaje(c.l, c.s, c.d)) + (c.maj ? o0 * (1 - (c.us || 0) * (c.vyj ? 1.55 : 1)) : c.k === BIC ? Math.max(o0, sirka(c.l.f) / 2 - 0.45) : o0 + (c.us || 0) * 0.95 - hladko(c.pre || 0) * Math.max(0, c.prs > 3 ? 3.05 : o0 + 2.25 - Math.max(o0, sirka(c.l.f) / 2 - 0.45))), fx = p.tx * c.d, fz = p.tz * c.d, x = p.x - fz * o, z = p.z + fx * o, A = Math.atan2(-fx, -fz), y = c.yg !== undefined && c.yl === c.l && (c.vd & 3) && Math.hypot(p.x - cam.x, p.z - cam.z) > 500 ? c.yg : (c.yl = c.l, c.yg = this.ground(c, p) ?? undefined, c.yg ?? null); if (y === null) continue; if (c.a === null) { c.a = A; c.x = x; c.z = z; c.y = y; }
      let da = A - c.a; while (da > Math.PI) da -= 6.283185; while (da < -Math.PI) da += 6.283185; const k = 1 - Math.exp(-dt * (c.ot > 0 ? 1.6 : 2 + c.v * 0.5)); const mx = 7 / Math.max(2.5, c.v) * dt, dA = c.ot > 0 || Math.abs(da) > 2.2 ? da * k : Math.max(-mx, Math.min(mx, da * k)); /* volant sa otáča postupne, auto sa v odbočke netrhne */ c.a += dA; c.yr = dA / Math.max(dt, 0.001); const j = Math.hypot(x - c.x, z - c.z) > 14 ? 1 : 1 - Math.exp(-dt * (c.ot > 0 ? 1.6 : 7)); c.x += (x - c.x) * j + fx * c.v * dt * (1 - j); c.z += (z - c.z) * j + fz * c.v * dt * (1 - j); this.poloz(c, p, y, cam, j, dt); if (((c.vd = (c.vd || 0) + 1) & 7) === 1) c.dom = c.l.f.b !== 'bridge' && this.land.vDome(c.x, c.z, 0.4); /* dom pod mostom auto nezakryje */ if (!c.dom) { vis.push(c); if (c.k === BIC) this.jazdec(c); if (TAH[c.k]) vis.push(this.naves(c, dt)); } const dz = Math.hypot(c.x - cam.x, c.z - cam.z); if (dz < 70 && c.k !== BIC) zvuk = Math.max(zvuk, Math.min(1, 0.12 + c.v / 18) * (DRUHY[c.k].l > 5.5 || c.k === 12 ? 1.4 : 1) * (1 - dz / 70) ** 1.6); } // cesta vedúca domom: auto v ňom nevidno
    for (const c of this.cars) if (c.dead && c.pl) c.pl.st = c.pl.st === 3 ? 0 : 2; this.cars = this.cars.filter((c) => !c.dead); this.zvuk = zvuk; this.majak.update(this.mj && !this.mj.dead && !this.mj.dom ? this.mj : null, pohlad || cam, this.oko, night); if (this.dalsie) vis.push(...this.dalsie()); this.fl.draw(vis, Math.round(cam.x / 200) * 200, Math.round(cam.z / 200) * 200, night > 0.4 || dazd, pohlad || cam);
  }
}
