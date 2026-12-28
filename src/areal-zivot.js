// Život v areáloch: do Thermal Parku chodia hostia z parkoviska, pri bazénoch sa prechádzajú kúpajúci sa a v chlade sa z vody parí. V elektrárňach a v Mondi obchádzajú zariadenia zamestnanci.
// Trasy (src/areal-trasy.json, metre od stredu areálu) obchádzajú budovy, bazény, ležadlá aj stromy. Kto kde je, vychádza zo spoločného času, všetci hráči vidia to isté. Ľudí kreslí Cestujuci (cez pri-domoch.js).
import * as THREE from 'three';
import { nah, cislo } from './plan-aut.js';
import { chlad } from './dav-model.js';
import { efekty } from './efekty.js';
import { STAVBY } from './modely/stavby/index.js';
import DATA from './areal-trasy.json';

const DOSAH = 230, PARA = 260, f3 = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; }, mod = (a, n) => ((a % n) + n) % n;
/** druhy ľudí: rýchlosť, od kedy do kedy, ako dlho sú na koncoch trasy [s], koľko ich chodí po jednej trase, schova = na konci vojde dnu alebo sadne do auta */
const KTO = { k: { v: 0.95, od: 9, po: 20.5, stoji: [9, 26], n: 2 }, h: { v: 1.2, od: 7.5, po: 21, stoji: [25, 140], n: 3, schova: 1 }, z: { v: 1.05, od: 5.8, po: 21.8, stoji: [12, 40], n: 1 } };
const PLAVKY = [0x1f3f7a, 0xb02a22, 0x17181b, 0x2a7a86, 0xd8702a, 0x7a2f4a], ZUPAN = [0xf2f0ea, 0xf2f0ea, 0xdfe8ee], VESTA = [0xe0701c, 0x2a5fa8];

export class ArealZivot {
  /** h = { scene, net, land, ces, plan, hod(), domoch } */
  constructor(h) { this.h = h; this.A = []; this.tH = 0; this.rn = 0; }
  reset() { this.A = []; this.tH = 0; }
  priprav(M) {
    const { net } = this.h, D = DATA[M.nazov], l = Math.hypot(...M.os), ux = M.os[0] / l, uz = M.os[1] / l, X = net.X(M.p[0]), Z = net.Z(M.p[1]), W = ([u, v]) => [X + u * ux - v * uz, Z + u * uz + v * ux];
    const T = D.trasy.map((t, i) => { const P = t.p.map(W), S = [0]; for (let k = 1; k < P.length; k++) S.push(S[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1])); return { k: t.k, P, S, L: S[S.length - 1], i }; });
    const m = { M, x: X, z: Z, r: Math.max(...T.flatMap((t) => t.P.map((p) => Math.hypot(p[0] - X, p[1] - Z)))), T, para: (D.para || []).map(W), L: [] }; const id = cislo(M.p[0], M.p[1]);
    for (const t of T) { const K = KTO[t.k]; for (let j = 0; j < K.n; j++) { const h = cislo(id, t.i, j), q = this.h.domoch.clovek(h, { x: 0, z: 0, y: 0, a: 0, typ: 0, dieta: t.k !== 'z' && nah(h, 4) < 0.22 }), v = K.v * (0.88 + nah(h, 5) * 0.28), s = [6, 7].map((n) => K.stoji[0] + nah(h, n) * (K.stoji[1] - K.stoji[0])); if (t.k === 'h' && nah(h, 8) < 0.6) q.fl |= 4; m.L.push({ q, t, K, v, s, h, c: { c1: q.c1, c2: q.c2 }, D: 999, je: undefined }); } }
    return m;
  }
  /** oblečenie: v lete plavky, v chlade župan, pri zariadeniach reflexná vesta a prilba */
  oblec(o, z) {
    const { q, t, h } = o, zena = q.fl & 1; if (t.k === 'h') { q.iv = null; return; } const w = 0.94 + nah(h, 9) * 0.07;
    if (t.k === 'z') { q.c1 = f3(VESTA[nah(h, 10) < 0.7 ? 0 : 1]); q.c2 = f3(0x2c3a52); q.iv = [7, 1, 4 * q.typ, 1, 1]; }
    else if (z > 0) { q.c1 = f3(ZUPAN[nah(h, 11) * 3 | 0]); q.c2 = q.c0; q.iv = [zena ? 2 : 0, 2, 4 * q.typ, w, q.dieta ? 0.7 : 1]; }
    else { const c = f3(PLAVKY[nah(h, 12) * PLAVKY.length | 0]); q.c1 = zena ? c : q.c0; q.c2 = zena ? q.c0 : c; q.iv = [zena ? 2 : 0, 0, 2 + 4 * q.typ, w, q.dieta ? 0.7 : 1]; }
    q.dz = false; q.ivz = z;
  }
  hladaj(c) {
    const { net } = this.h, L = []; for (const M of STAVBY) { if (!DATA[M.nazov] || Math.hypot(net.X(M.p[0]) - c.x, net.Z(M.p[1]) - c.z) > DOSAH + 260) continue; L.push(this.A.find((a) => a.M === M && Math.abs(a.x - net.X(M.p[0])) < 0.5 && Math.abs(a.z - net.Z(M.p[1])) < 0.5) || this.priprav(M)); } this.A = L;
  }
  krok(dt, c) {
    if ((this.tH -= dt) <= 0) { this.tH = 1.9; this.hladaj(c); } if (!this.A.length) return; const { ces, plan, hod, land, domoch } = this.h, T = plan.cas(), H = hod(), z = chlad(), V = [], max = Math.round((ces.max ?? 100) / 3);
    for (const a of this.A) {
      if (a.para.length && z > 0 && Math.hypot(a.x - c.x, a.z - c.z) < PARA + 200) this.para(a, dt, c, z, land);
      if (ces.on !== false) for (const o of a.L) this.clovek(o, T, H, z, dt, c, land, V);
    }
    if (V.length > max) { V.sort((p, q) => p.D - q.D); V.length = max; } if (V.length) domoch.navyse = (domoch.navyse || []).concat(V.map((o) => o.q));
  }
  clovek(o, T, H, z, dt, c, land, V) {
    const { t, K, q, v, s, h } = o, ide = t.L / v, P = 2 * ide + s[0] + s[1], e = mod(T + nah(h, 1) * P, P), k = e < ide ? 0 : e < ide + s[0] ? 1 : e < 2 * ide + s[0] ? 2 : 3, m = k === 0 ? e * v : k === 1 ? t.L : k === 2 ? t.L - (e - ide - s[0]) * v : 0, dnu = !!K.schova && (k === 1 || k === 3);
    // príde a odíde nenápadne: ďaleko od hráča alebo keď je práve dnu
    const je = H > K.od + nah(h, 2) * 1.2 && H < K.po - nah(h, 3) * 1.2 && !(this.h.ces.prsi && t.k !== 'z' && nah(h, 13) < 0.75); if (o.je === undefined || (o.je !== je && (o.D > 120 || dnu))) o.je = je;
    let i = 1; while (i < t.S.length - 1 && t.S[i] < m) i++; const A = t.P[i - 1], B = t.P[i], d = t.S[i] - t.S[i - 1] || 1, u = (m - t.S[i - 1]) / d, sm = k === 2 ? -1 : 1, tx = (B[0] - A[0]) / d * sm, tz = (B[1] - A[1]) / d * sm, bok = (nah(h, 14) - 0.5) * 0.5, x = A[0] + (B[0] - A[0]) * u - tz * bok * sm, zz = A[1] + (B[1] - A[1]) * u + tx * bok * sm; o.D = Math.hypot(x - c.x, zz - c.z); if (!o.je || dnu || o.D > DOSAH) { o.bol = 0; return; }
    const y = land.y(x, zz, null); if (y === null || land.vDome(x, zz, 0.2)) { o.bol = 0; return; } const stoji = k === 1 || k === 3, typ = stoji && t.k === 'z' ? 9 : 0; if (q.typ !== typ || q.ivz !== z || !o.obl) { q.typ = typ; o.obl = 1; this.oblec(o, z); }
    let r = Math.atan2(-tx, -tz) + (stoji ? (nah(h, 15, k) - 0.5) * 2.4 : 0) - q.a; r = Math.atan2(Math.sin(r), Math.cos(r)); q.a += o.bol ? r * Math.min(1, dt * 4) : r; o.bol = 1; q.x = x; q.z = zz; q.y = y + 0.02; q.w = stoji ? 0 : 0.85; q.f = stoji ? T % 1000 * 1.2 : T % 10000 * v * 4.9; V.push(o);
  }
  /** para nad teplou vodou: v zime hustá, na jar a na jeseň len ráno a večer */
  para(a, dt, c, z, land) {
    const H = this.h.hod(), E = (this.ef = efekty(this.h.scene)), sila = z > 0.8 ? 1 : H < 9.5 || H > 18 ? 0.45 : 0.12, B = a.para; if (E.L.length > 420) return; this.rn += dt * 80 * sila;
    while (this.rn >= 1) { this.rn--; const p = B[(this.po = ((this.po || 0) + 37) % B.length)], D = Math.hypot(p[0] - c.x, p[1] - c.z); if (D > PARA) continue; if (D > 90 && Math.random() < 0.6) continue; const y = land.y(p[0], p[1], null); if (y !== null) E.daj('hmla', [p[0], y + 0.35, p[1]], [0.12, 0.25, 0.08], 1, 0.12, 1.2); }
  }
}
