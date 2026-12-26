// Modely cestných vozidiel: osobné, SUV, pickup, dodávka, nákladné, kamión s návesom, autobus, motorka a traktor.
// Každé má podrobnú podobu nablízko a ľahkú do diaľky. Predok = −z, vpravo = +x, biela plocha sa farbí podľa auta.
import * as THREE from 'three';
import { Builder } from './build.js';

/** l = dĺžka, z = koľko vozidla je za jeho stredom (kamión aj s návesom), v = najvyššia rýchlosť m/s, sv = výška a rozchod svetiel */
export const DRUHY = [{ l: 4.1 }, { l: 4.6 }, { l: 5.6 }, { l: 8.5, v: 23 }, { l: 11.8, v: 24 }, { l: 4.64 }, { l: 4.5 }, { l: 3.5 }, { l: 5.3 }, { l: 5.8, z: 13.6, v: 23 }, { l: 12.6 }, { l: 2.1 }, { l: 4.2, v: 8.5 }, { l: 5.6 }, { l: 8.5 }, { l: 4.6 }];
export const NAZVY = ['Osobné auto', 'Kombi', 'Dodávka', 'Nákladné auto', 'Autobus', 'Sedan', 'SUV', 'Malé mestské auto', 'Pickup', 'Ťahač', 'Náves', 'Motorka', 'Traktor', 'Sanitka', 'Hasičské auto', 'Policajné auto'];
export const pred = (k) => DRUHY[k].l / 2, zad = (k) => DRUHY[k].z ?? DRUHY[k].l / 2;
const W = 0xffffff, G = 0x0d141a, T = 0x101011, P = 0x1a1b1d, KOV = 0x9a9fa3;
// druh povrchu: 0 lak farbený podľa auta, 1 sklo, 2 matné, 3 predné svetlá, 4 zadné, 5 a 6 smerovky vľavo a vpravo, 7 lak vlastnej farby, 8 svietiaca tabuľa, 9 a 10 modré majáky, ktoré sa striedajú
const LAK = 0, SKLO = 1, MAT = 2, PRED = 3, ZADNE = 4, LSM = 5, PSM = 6, FAR = 7, TAB = 8, MLA = 9, MPR = 10;

class Voz extends Builder {
  constructor() { super(); this.m = []; this.kl = []; this.d = MAT; }
  dopln() { while (this.m.length < this.p.length / 3) { this.m.push(this.d); this.kl.push(0, 0, 0); } return this; }
  na(d) { this.d = d; return this; }
  tri(...a) { super.tri(...a); this.dopln(); }
  geo(...a) { super.geo(...a); return this.dopln(); }
  hotovo() { const g = this.build(); g.setAttribute('mt', new THREE.Float32BufferAttribute(this.m, 1)); g.setAttribute('kl', new THREE.Float32BufferAttribute(this.kl, 3)); return g; }
  /** hladký plášť cez priečne rezy; R = [[ [x, y, z], … ], …] pravá polovica rezu zdola nahor, ľavá sa zrkadlí */
  plast(R, col) {
    const K = R.map((r) => [...r, ...r.slice(0, -1).reverse().map(([x, y, z]) => [-x, y, z])]), n = K[0].length, all = K.flat(), s = [0, 1, 2].map((i) => (Math.min(...all.map((q) => q[i])) + Math.max(...all.map((q) => q[i]))) / 2), F = [], N = new Map(), kl = (p) => p.map((v) => Math.round(v * 500)).join();
    const f = (a, b, c, hl) => { const u = b.map((v, i) => v - a[i]), v = c.map((q, i) => q - a[i]); let m = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...m); if (l < 1e-7) return; const o = m.reduce((q, w, i) => q + w * ((a[i] + b[i] + c[i]) / 3 - s[i]), 0) < 0; if (o) { m = m.map((q) => -q); [b, c] = [c, b]; } F.push([a, b, c, hl ? null : m.map((q) => q / l)]); if (hl) for (const p of [a, b, c]) { const k = kl(p), q = N.get(k) || [0, 0, 0]; m.forEach((w, i) => { q[i] += w; }); N.set(k, q); } };
    for (let i = 1; i < K.length; i++) for (let j = 1; j < n; j++) { f(K[i - 1][j - 1], K[i][j - 1], K[i][j], true); f(K[i - 1][j - 1], K[i][j], K[i - 1][j], true); }
    for (const r of [K[0], K[K.length - 1]]) { const c = [0, (r[0][1] + r[(n - 1) / 2][1]) / 2, r[0][2]]; for (let j = 0; j < n; j++) f(c, r[j], r[(j + 1) % n]); }
    const C = new THREE.Color(col); for (const t of F) for (const p of t.slice(0, 3)) { let m = t[3]; if (!m) { m = N.get(kl(p)); const l = Math.hypot(...m) || 1; m = m.map((q) => q / l); } this.p.push(...p); this.n.push(...m); this.c.push(C.r, C.g, C.b); } return this.dopln();
  }
  /** štvoruholník na oboch bokoch, body [x, y, z] pre pravú stranu proti smeru hodín pri pohľade zvonka */
  boky(q, col) { this.quad(...q, col); this.quad(...[...q].reverse().map(([x, y, z]) => [-x, y, z]), col); }
  /** kolesá: nablízko tmavý blatník, pneumatika a disk s lúčmi, do diaľky len tmavý kruh; polomer a stred idú do kl, aby sa točili */
  kolesa(w, zs, r, jem, dvoj) {
    this.na(MAT); for (const s of [-1, 1]) for (const z of zs) {
      if (!jem) { this.geo(new THREE.CircleGeometry(r, 7), T, new THREE.Matrix4().makeRotationY(s * Math.PI / 2).setPosition(s * (w + 0.01), r, z)); continue; }
      this.geo(new THREE.CircleGeometry(r * 1.16, 18), 0x060607, new THREE.Matrix4().makeRotationY(s * Math.PI / 2).setPosition(s * (w + 0.003), r + 0.02, z));
      const o = this.p.length / 3, d = (R, x, c, n) => this.geo(new THREE.CircleGeometry(R, n), c, new THREE.Matrix4().makeRotationY(s * Math.PI / 2).setPosition(s * (w + x), r, z)); this.geo(new THREE.CylinderGeometry(r, r, dvoj ? 0.5 : 0.2, 18, 1, true).rotateZ(Math.PI / 2), T, new THREE.Matrix4().setPosition(s * (w - (dvoj ? 0.24 : 0.09)), r, z)); d(r, 0.012, T, 18); this.na(FAR); d(r * 0.66, 0.016, 0x9ea3a7, 14); this.na(MAT);
      for (let i = 0; i < 5; i++) { const a = i * 1.2566, g = new THREE.PlaneGeometry(r * 0.3, r * 0.13).rotateY(s * Math.PI / 2).translate(0, 0, r * 0.4).rotateX(a); this.geo(g, 0x232527, new THREE.Matrix4().setPosition(s * (w + 0.02), r, z)); }
      for (let i = o; i < this.p.length / 3; i++) this.kl.splice(i * 3, 3, r, z, r);
    }
  }
}
/** rez karosérie: polovičná šírka, spodok, výška pleca a stredu */
const rez = (z, w, y0, y1, t, jem = 1) => (jem ? [[w - 0.12, y0, z], [w - 0.02, y0 + 0.09, z], [w, y0 + (y1 - y0) * 0.55, z], [w - 0.025, y1 - 0.07, z], [w - 0.1, y1, z], [w * 0.5, t - 0.008, z], [0, t, z]] : [[w - 0.04, y0, z], [w, y0 + (y1 - y0) * 0.6, z], [w - 0.07, y1, z], [0, t, z]]);

function osobne(o, jem) {
  const b = new Voz(), { L, w, h, yb, z0, z1, z2, z3 } = o, y0 = o.y0 || 0.2, yh = o.yh || yb - 0.1, yk = o.yk || yb, r = o.r || 0.32, q = (z, a, c, d, e) => rez(z, w - a, y0 + c, d, e, jem);
  b.na(LAK).plast(jem ? [q(-L, 0.2, 0.12, yh - 0.2, yh - 0.17), q(-L + 0.07, 0.1, 0.03, yh - 0.08, yh - 0.05), q(-L + 0.3, 0.03, 0, yh - 0.02, yh + 0.02), q(z0 - 0.1, 0, 0, yb - 0.03, yb + 0.03), q(z0 + 0.5, 0, 0, yb, yb + 0.02), q(z3 - 0.3, 0, 0, yb, yb + 0.02), q(L - 0.28, 0.02, 0, yk - 0.01, yk + 0.01), q(L - 0.06, 0.08, 0.03, yk - 0.05, yk - 0.03), q(L, 0.16, 0.12, yk - 0.16, yk - 0.14)] : [q(-L, 0.12, 0.08, yh - 0.12, yh - 0.1), q(-L + 0.25, 0.02, 0, yh, yh), q(z0, 0, 0, yb, yb), q(L - 0.1, 0.02, 0, yk, yk), q(L, 0.1, 0.08, yk - 0.12, yk - 0.1)], W);
  // kabína: sklo okolo, strecha a stĺpiky v laku
  const wb = w - 0.07, wr = w - 0.24, ys = h - 0.07, bx = (y) => wb + (wr - wb) * (y - yb) / (ys - yb), zf = (y) => z0 + (z1 - z0) * (y - yb) / (ys - yb), zr = (y) => z3 + (z2 - z3) * (y - yb) / (ys - yb), S = (y, z, e = 0) => [bx(y) + e, y, z];
  b.na(SKLO); b.boky([S(yb, z3), S(yb, z0), S(ys, z1), S(ys, z2)], G); b.quad([wb, yb, z0], [-wb, yb, z0], [-wr, ys, z1], [wr, ys, z1], G); b.quad([-wb, yb, z3], [wb, yb, z3], [wr, ys, z2], [-wr, ys, z2], G);
  b.na(LAK).plast([[[wr, ys, z1], [wr * 0.6, ys + 0.015, z1], [0, ys + 0.02, z1]], [[wr, ys + 0.01, z1 + 0.18], [wr * 0.75, h - 0.01, z1 + 0.18], [0, h, z1 + 0.18]], [[wr, ys + 0.01, z2 - 0.15], [wr * 0.75, h - 0.01, z2 - 0.15], [0, h, z2 - 0.15]], [[wr, ys, z2], [wr * 0.6, ys + 0.015, z2], [0, ys + 0.02, z2]]], W);
  const pas = (ya, yc, a0, a1, c0, c1, col = W) => b.boky([S(ya, a1, 0.007), S(ya, a0, 0.007), S(yc, c0, 0.007), S(yc, c1, 0.007)], col), ym = ys - 0.045;
  if (jem) {
    pas(yb, ys, z0, z0 + 0.09, z1, z1 + 0.08); pas(yb, ys, z3 - (o.C || 0.16), z3, z2 - (o.C || 0.16) * 0.8, z2); pas(ym, ys, zf(ym), zr(ym), z1, z2); for (const z of o.B) pas(yb, ys, z - 0.045, z + 0.045, z - 0.04, z + 0.04, 0x111214); pas(yb, yb + 0.03, z0, z3, zf(yb + 0.03), zr(yb + 0.03));
    b.na(MAT); for (const z of [...o.B, o.B[0] - 0.95, o.zd || z3 - 0.55]) b.box(0, (y0 + yb) / 2 + 0.06, z, 2 * w + 0.004, yb - y0 - 0.2, 0.012, 0x17181a); b.box(0, y0 + 0.07, 0.02, 2 * w - 0.02, 0.1, L * 1.15, P);
    b.na(LAK); for (const s of [-1, 1]) { b.box(s * (w + 0.09), yb + 0.08, z0 + 0.3, 0.17, 0.12, 0.09, W); for (const z of o.B) b.box(s * (w - 0.005), yb - 0.14, z - 0.16, 0.03, 0.03, 0.15, W); }
    b.na(MAT).box(0, y0 + 0.17, -L + 0.015, 2 * w - 0.5, 0.15, 0.08, P).box(0, yh - 0.24, -L + 0.03, w * 0.95, 0.12, 0.08, 0x0c0d0e).box(0, y0 + 0.16, L - 0.01, 2 * w - 0.46, 0.13, 0.08, P); b.na(FAR).box(0, y0 + 0.2, -L - 0.03, 0.52, 0.11, 0.015, 0xf1f1ec).box(0, yk - 0.3, L + 0.005, 0.52, 0.11, 0.02, 0xf1f1ec).box(0, yh - 0.17, -L + 0.0, 0.1, 0.07, 0.03, 0xd6dadd);
    if (o.lyz) for (const s of [-1, 1]) b.rod([s * (wr - 0.04), h + 0.045, z1 + 0.25], [s * (wr - 0.04), h + 0.045, z2 - 0.2], 0.016, KOV, 5);
  } else { pas(yb, ys, z0, z0 + 0.1, z1, z1 + 0.1); pas(yb, ys, z3 - 0.2, z3, z2 - 0.15, z2); }
  if (o.korba) { b.na(MAT).box(0, yb + 0.012, (z3 + L) / 2 + 0.03, 2 * w - 0.3, 0.03, L - z3 - 0.25, 0x141516); b.na(LAK); for (const s of [-1, 1]) b.box(s * (w - 0.08), yb + 0.05, (z3 + L) / 2, 0.1, 0.12, L - z3 - 0.06, W); b.box(0, yb + 0.05, L - 0.07, 2 * w - 0.2, 0.12, 0.08, W); }
  svetla(b, w - 0.1, -L + 0.05, L - 0.035, yh - 0.17, yk - 0.13, jem, o.vys);
  b.kolesa(w, o.ko, r, jem); if (o.navyse) o.navyse(b, jem); return b.hotovo();
}
/** predné a zadné svetlá so smerovkami; vys = zadné svetlá na výšku */
function svetla(b, x, z0, z1, y0, y1, jem, vys) {
  for (const s of [-1, 1]) { const sm = s > 0 ? PSM : LSM; b.na(PRED).box(s * (x - 0.15), y0, z0, 0.34, 0.13, 0.1, 0xe9edf0, -s * 0.32); b.na(ZADNE); if (vys) b.box(s * (x - 0.02), y1 + 0.02, z1, 0.15, 0.42, 0.08, 0x8e1410); else b.box(s * (x - 0.13), y1, z1, 0.36, 0.14, 0.08, 0x8e1410, s * 0.22); b.na(sm).box(s * (x + 0.045), y0 - 0.01, z0 + 0.09, 0.05, 0.1, 0.13, 0xd9832a).box(s * (x - 0.1), y1 - (vys ? 0.24 : 0.1), z1 + 0.005, 0.2, 0.06, 0.08, 0xc9741e); if (jem) b.na(FAR).box(s * (x - 0.15), y0 - 0.085, z0 - 0.02, 0.3, 0.02, 0.05, 0xc4c8cb, -s * 0.32); }
  if (jem && !vys) b.na(ZADNE).box(0, y1 + 0.17, z1 - 0.12, 0.34, 0.03, 0.03, 0x7a100c);
}
const O = {
  0: { L: 2.05, w: 0.88, h: 1.46, yb: 0.94, z0: -0.98, z1: -0.22, z2: 1.38, z3: 1.9, B: [0.32], ko: [-1.28, 1.26], C: 0.3, vys: 1 },
  1: { L: 2.3, w: 0.9, h: 1.48, yb: 0.95, z0: -1.1, z1: -0.36, z2: 1.86, z3: 2.2, B: [0.16, 1.12], ko: [-1.4, 1.36], lyz: 1, vys: 1 },
  5: { L: 2.32, w: 0.9, h: 1.43, yb: 0.93, yk: 0.99, z0: -1.02, z1: -0.26, z2: 0.95, z3: 1.62, B: [0.3], ko: [-1.4, 1.38], C: 0.24 },
  6: { L: 2.25, w: 0.94, h: 1.7, yb: 1.08, y0: 0.32, z0: -1.12, z1: -0.5, z2: 1.72, z3: 2.12, B: [0.1, 1.08], ko: [-1.36, 1.34], r: 0.37, lyz: 1, vys: 1 },
  7: { L: 1.75, w: 0.81, h: 1.5, yb: 0.95, z0: -1.05, z1: -0.42, z2: 1.2, z3: 1.62, B: [0.35], ko: [-1.16, 1.14], r: 0.29, C: 0.26, vys: 1 },
  8: { L: 2.65, w: 0.95, h: 1.78, yb: 1.12, y0: 0.36, z0: -1.28, z1: -0.66, z2: 0.62, z3: 0.8, B: [-0.12], zd: 0.72, ko: [-1.66, 1.62], r: 0.39, C: 0.12, korba: 1, vys: 1 },
};
function dodavka(jem, navyse) {
  const b = new Voz(), w = 0.99, R = (z, a, y0, y1, t) => rez(z, w - a, y0, y1, t, jem); b.na(LAK).plast([R(-2.8, 0.16, 0.42, 0.84, 0.88), R(-2.7, 0.06, 0.34, 1.0, 1.05), R(-2.2, 0.0, 0.3, 1.2, 1.28), R(-1.42, 0.04, 0.3, 2.06, 2.2), R(-1.1, 0.0, 0.3, 2.13, 2.27), R(2.68, 0.0, 0.3, 2.13, 2.27), R(2.8, 0.08, 0.4, 2.04, 2.16)], W);
  b.na(SKLO).quad([0.86, 1.36, -2.13], [-0.86, 1.36, -2.13], [-0.78, 2.08, -1.51], [0.78, 2.08, -1.51], G); b.boky([[w + 0.006, 1.3, -0.62], [w + 0.006, 1.3, -1.82], [w - 0.02, 1.92, -1.36], [w - 0.02, 1.92, -0.62]], G); for (const s of [-1, 1]) b.box(s * 0.45, 1.66, 2.79, 0.66, 0.56, 0.02, G);
  if (jem) { b.na(MAT); for (const z of [-0.52, 0.72]) b.box(0, 1.2, z, 2 * w + 0.006, 1.6, 0.014, 0x1b1c1e); b.box(0, 1.2, 2.795, 0.014, 1.6, 0.02, 0x1b1c1e).box(0, 0.48, -2.79, 1.6, 0.24, 0.1, P).box(0, 0.42, 2.78, 1.84, 0.18, 0.12, P).box(0, 0.8, -2.79, 0.9, 0.14, 0.05, 0x0c0d0e).box(0, 0.36, 0, 2 * w - 0.02, 0.12, 3, P); for (const s of [-1, 1]) b.box(s * 1.1, 1.42, -1.72, 0.18, 0.32, 0.1, P); b.na(FAR).box(0, 0.55, -2.85, 0.52, 0.11, 0.015, 0xf1f1ec).box(0, 0.75, 2.81, 0.52, 0.11, 0.015, 0xf1f1ec); }
  svetla(b, 0.9, -2.72, 2.78, 0.9, 1.05, jem, 1); b.kolesa(w, [-1.85, 1.75], 0.35, jem); if (navyse) navyse(b, jem); return b.hotovo();
}
/** kabína nákladného auta: z = predok */
function kabina(b, z, h, l, jem) {
  const w = 1.2, R = (q, a, y0, y1, t) => rez(q, w - a, y0, y1, t, jem); b.na(LAK).plast([R(z, 0.1, 0.5, h - 0.35, h - 0.28), R(z + 0.12, 0.02, 0.42, h - 0.12, h - 0.03), R(z + 0.6, 0, 0.42, h - 0.02, h + 0.08), R(z + l, 0, 0.5, h, h + 0.1)], W); b.na(SKLO).box(0, h - 0.85, z + 0.05, 2.06, 0.82, 0.1, G); for (const s of [-1, 1]) b.box(s * (w - 0.005), h - 0.85, z + 0.72, 0.03, 0.7, 0.86, G);
  b.na(MAT).box(0, 0.62, z - 0.0, 2.3, 0.36, 0.12, P).box(0, 1.25, z - 0.005, 1.3, 0.62, 0.05, 0x101113); if (jem) { for (let i = 0; i < 3; i++) b.box(0, 1.08 + i * 0.17, z - 0.035, 1.24, 0.03, 0.02, KOV); for (const s of [-1, 1]) b.box(s * 1.36, h - 0.7, z + 0.2, 0.2, 0.52, 0.12, P).box(s * 1.18, 0.62, z + 0.75, 0.12, 0.1, 0.5, 0x2a2c2e); b.na(FAR).box(0, 0.62, z - 0.07, 0.52, 0.11, 0.015, 0xf1f1ec); }
  for (const s of [-1, 1]) { b.na(PRED).box(s * 0.88, 0.86, z + 0.0, 0.42, 0.17, 0.1, 0xe9edf0); b.na(s > 0 ? PSM : LSM).box(s * 1.13, 0.86, z + 0.04, 0.1, 0.15, 0.12, 0xd9832a); }
}
const zadne = (b, z, y, x = 0.98) => { for (const s of [-1, 1]) { b.na(ZADNE).box(s * x, y, z, 0.3, 0.16, 0.06, 0x8e1410); b.na(s > 0 ? PSM : LSM).box(s * (x - 0.24), y, z, 0.14, 0.14, 0.06, 0xc9741e); } };
function nakladne(jem) {
  const b = new Voz(); kabina(b, -4.25, 2.75, 1.85, jem); b.na(FAR).box(0, 2.2, 1.0, 2.48, 2.55, 6.4, 0xe6e6e1); b.na(LAK).box(0, 1.35, 1.0, 2.5, 0.28, 6.41, W); b.na(MAT).box(0, 0.8, 0.5, 0.95, 0.22, 7.2, P).box(0, 0.5, 4.15, 2.3, 0.12, 0.1, 0xc4c8cb); if (jem) { for (const s of [-1, 1]) b.box(s * 1.1, 0.72, 0.1, 0.12, 0.5, 2.6, 0x55595c); for (const s of [-1, 0, 1]) b.box(s * 0.62, 2.2, 4.21, 0.03, 2.4, 0.03, 0x8b9094); } zadne(b, 4.22, 0.78); b.kolesa(1.2, [-3.2, 2.3], 0.48, jem, 1); return b.hotovo();
}
function tahac(jem) { const b = new Voz(); kabina(b, -2.9, 3.35, 2.15, jem); if (jem) b.na(LAK).plast([[[1.05, 3.42, -2.3], [0.6, 3.46, -2.3], [0, 3.48, -2.3]], [[1.1, 3.42, -0.8], [0.7, 3.92, -0.8], [0, 3.95, -0.8]]], W); b.na(MAT).box(0, 0.82, 0.9, 0.95, 0.24, 3.8, P).box(0, 1.05, 1.55, 1.1, 0.12, 1.1, 0x2b2d2f); for (const s of [-1, 1]) b.box(s * 0.95, 0.72, 0.05, 0.42, 0.5, 1.0, KOV); zadne(b, 2.82, 0.78, 0.85); b.kolesa(1.2, [-1.85, 1.75], 0.5, jem, 1); return b.hotovo(); }
/** náves: stred je v polovici jeho dĺžky, čap ťahača je 5,2 m pred ním */
function naves(jem) {
  const b = new Voz(); b.na(LAK).box(0, 2.62, 0, 2.52, 2.62, 12.5, W); b.na(MAT).box(0, 1.2, 0, 2.5, 0.2, 12.5, 0x2a2c2f).box(0, 1.0, 1.5, 1.0, 0.25, 9, P).box(0, 0.55, 6.2, 2.3, 0.12, 0.1, 0xc4c8cb); if (jem) { for (let i = 0; i <= 10; i++) b.box(0, 1.42, -6 + i * 1.2, 2.545, 0.2, 0.05, 0x3a3d40); b.na(FAR).box(0, 3.9, 0, 2.54, 0.07, 12.52, 0xc9cdd0).box(0, 2.55, 6.26, 2.4, 2.5, 0.02, 0xd9dbd8); b.na(MAT).box(0, 2.55, 6.275, 0.03, 2.5, 0.02, 0x707579); for (const s of [-1, 1]) b.box(s * 0.75, 0.62, -3.3, 0.12, 0.95, 0.12, P); } zadne(b, 6.28, 0.95); b.kolesa(1.22, [2.6, 3.9, 5.2], 0.5, jem, 1); return b.hotovo();
}
function autobus(jem) {
  const b = new Voz(), w = 1.27, R = (z, a, y1, t) => rez(z, w - a, 0.34, y1, t, jem); b.na(LAK).plast([R(-5.9, 0.12, 2.85, 2.95), R(-5.75, 0.02, 3.0, 3.1), R(-5.2, 0, 3.05, 3.16), R(5.6, 0, 3.05, 3.16), R(5.9, 0.08, 2.9, 3.0)], W); b.na(SKLO).box(0, 1.92, -5.87, 2.24, 1.62, 0.1, G).box(0, 2.2, 5.88, 1.9, 0.95, 0.08, G); for (const s of [-1, 1]) b.box(s * (w - 0.02), 2.12, 0.1, 0.05, 1.08, 10.7, G);
  b.na(TAB).box(0, 2.86, -5.9, 1.5, 0.2, 0.06, 0xffa531); b.na(MAT).box(0, 0.5, -5.88, 2.3, 0.26, 0.1, P).box(0, 0.45, 5.88, 2.3, 0.2, 0.1, P); if (jem) { for (const s of [-1, 1]) { for (let i = 0; i < 7; i++) b.box(s * (w + 0.007), 2.12, -4.4 + i * 1.5, 0.012, 1.06, 0.07, 0x15171a); b.box(s * 1.42, 2.45, -5.85, 0.16, 0.5, 0.2, P); } b.na(SKLO); for (const z of [-4.9, 0.7]) b.box(w + 0.006, 1.6, z, 0.03, 2.15, 1.15, 0x16212a); b.na(MAT); for (const z of [-4.9, 0.7]) b.box(w + 0.014, 1.6, z, 0.03, 2.15, 0.04, 0x0c0d0e); b.box(0, 3.24, 1.2, 1.7, 0.2, 2.6, 0xb9bdc0); }
  svetla(b, 1.12, -5.86, 5.88, 0.82, 1.2, jem, 1); b.kolesa(w, [-3.3, 2.7], 0.48, jem, 1); return b.hotovo();
}
function motorka(jem) {
  const b = new Voz(), s = jem ? 14 : 6; b.na(MAT); for (const z of [-0.72, 0.72]) { const o = b.p.length / 3; b.geo(new THREE.CylinderGeometry(0.31, 0.31, 0.13, s).rotateZ(Math.PI / 2), T, new THREE.Matrix4().setPosition(0, 0.31, z)); if (jem) { b.geo(new THREE.CylinderGeometry(0.19, 0.19, 0.14, 10).rotateZ(Math.PI / 2), KOV, new THREE.Matrix4().setPosition(0, 0.31, z)); for (const q of [0, 1.047, 2.094]) b.box(0, 0.31, z, 0.15, 0.34, 0.04, 0x232527, 0, q); for (let i = o; i < b.p.length / 3; i++) b.kl.splice(i * 3, 3, 0.31, z, 0.31); } }
  const gu = (x, y, z, a, c, d, col) => b.geo(new THREE.SphereGeometry(1, s, jem ? 9 : 5), col, new THREE.Matrix4().makeScale(a, c, d).setPosition(x, y, z)); b.box(0, 0.5, 0, 0.26, 0.34, 0.55, 0x3a3d40).rod([0, 0.35, -0.7], [0, 1.0, -0.42], 0.045, KOV, 6).rod([-0.33, 1.02, -0.4], [0.33, 1.02, -0.4], 0.02, P, 5); b.na(LAK); gu(0, 0.82, -0.18, 0.17, 0.16, 0.33, W); gu(0, 0.86, -0.56, 0.15, 0.2, 0.16, W); gu(0, 0.82, 0.62, 0.11, 0.08, 0.3, W); b.na(MAT).box(0, 0.85, 0.28, 0.26, 0.09, 0.5, 0x18191b);
  b.rod([0, 0.92, 0.2], [0, 1.4, -0.08], 0.17, 0x1d2126, jem ? 10 : 5); for (const k of [-1, 1]) b.rod([k * 0.13, 0.92, 0.2], [k * 0.2, 0.72, -0.2], 0.085, 0x23262b, 6).rod([k * 0.2, 0.72, -0.2], [k * 0.17, 0.32, 0.08], 0.06, 0x23262b, 6).rod([k * 0.2, 1.36, -0.08], [k * 0.29, 1.04, -0.38], 0.05, 0x1d2126, 6); b.na(LAK); gu(0, 1.58, -0.13, 0.135, 0.15, 0.155, W); b.na(SKLO); gu(0, 1.58, -0.2, 0.115, 0.07, 0.1, G);
  b.na(PRED).box(0, 0.88, -0.72, 0.17, 0.13, 0.05, 0xe9edf0); b.na(ZADNE).box(0, 0.8, 0.92, 0.15, 0.07, 0.04, 0x8e1410); for (const k of [-1, 1]) b.na(k > 0 ? PSM : LSM).box(k * 0.2, 0.86, -0.6, 0.07, 0.05, 0.05, 0xd9832a).box(k * 0.16, 0.74, 0.88, 0.07, 0.05, 0.05, 0xc9741e); return b.hotovo();
}
function traktor(jem) {
  const b = new Voz(), n = jem ? 20 : 8, kol = (x, z, r, sir) => { const o = b.p.length / 3; b.na(MAT); b.geo(new THREE.CylinderGeometry(r, r, sir, n).rotateZ(Math.PI / 2), T, new THREE.Matrix4().setPosition(x, r, z)); if (jem) { b.na(FAR).geo(new THREE.CylinderGeometry(r * 0.56, r * 0.56, sir + 0.03, 14).rotateZ(Math.PI / 2), 0xd9b13a, new THREE.Matrix4().setPosition(x, r, z)); b.na(MAT); for (let i = 0; i < 9; i++) b.box(x, r, z, sir * 0.96, 2 * r + 0.05, 0.07, 0x1a1a1b, 0, i * 0.349); for (let i = o; i < b.p.length / 3; i++) b.kl.splice(i * 3, 3, r, z, r); } };
  for (const s of [-1, 1]) { kol(s * 0.82, 1.05, 0.85, 0.46); kol(s * 0.78, -1.32, 0.52, 0.32); b.na(LAK).box(s * 0.84, 1.76, 1.05, 0.5, 0.06, 1.3, W).box(s * 0.84, 1.62, 0.42, 0.5, 0.3, 0.06, W); }
  b.na(MAT).box(0, 0.8, -0.3, 0.5, 0.5, 3.0, 0x2a2c2f); b.na(LAK).plast([-2.0, -1.9, -0.35].map((z, i) => rez(z, [0.3, 0.38, 0.42][i], 0.85, [1.38, 1.46, 1.6][i], [1.42, 1.52, 1.66][i], jem)), W); b.na(MAT).box(0, 1.12, -2.0, 0.5, 0.42, 0.05, 0x121314).rod([0.34, 1.5, -0.85], [0.34, 2.45, -0.85], 0.045, 0x2c2e30, 7); b.na(SKLO).box(0, 1.98, 0.42, 1.36, 1.02, 1.4, G); b.na(MAT); for (const s of [-1, 1]) for (const z of [-0.28, 0.45, 1.12]) b.box(s * 0.685, 1.98, z, 0.05, 1.04, 0.06, P); b.na(LAK).box(0, 2.55, 0.42, 1.5, 0.13, 1.6, W); for (const s of [-1, 1]) { b.na(PRED).box(s * 0.22, 1.24, -2.02, 0.16, 0.13, 0.05, 0xe9edf0); b.na(ZADNE).box(s * 0.95, 1.6, 1.72, 0.16, 0.12, 0.05, 0x8e1410); b.na(s > 0 ? PSM : LSM).box(s * 0.72, 2.42, -0.36, 0.1, 0.1, 0.05, 0xd9832a).box(s * 0.76, 1.6, 1.72, 0.12, 0.1, 0.05, 0xc9741e); } return b.hotovo();
}
/** svetelná rampa s modrými majákmi na streche */
const rampa = (b, y, z, w) => { b.na(MAT).box(0, y, z, w * 2, 0.05, 0.3, 0x2a2d31).box(0, y + 0.08, z, 0.3, 0.12, 0.26, 0xd9dcdf); for (const s of [-1, 1]) b.na(s < 0 ? MLA : MPR).box(s * (w / 2 + 0.08), y + 0.09, z, w - 0.18, 0.14, 0.27, 0x1c45c8); };
const mriezka = (b, z, y, x) => { for (const s of [-1, 1]) b.na(s < 0 ? MPR : MLA).box(s * x, y, z, 0.16, 0.07, 0.03, 0x1c45c8); };
const sanitka = (b, jem) => { b.na(FAR).box(0, 1.08, 0.5, 2.0, 0.2, 4.3, 0xc81e1a).box(0, 0.84, 0.5, 2.0, 0.08, 4.3, 0x1c3f8c).box(0, 1.72, 1.2, 2.0, 0.5, 0.14, 0x1c3f8c).box(0, 1.72, 1.2, 2.0, 0.14, 0.5, 0x1c3f8c); if (jem) b.box(0, 1.02, -2.62, 0.9, 0.16, 0.2, 0xc81e1a); rampa(b, 2.28, -0.95, 0.75); mriezka(b, -2.83, 0.72, 0.34); for (const s of [-1, 1]) b.na(s < 0 ? MPR : MLA).box(s * 0.8, 2.22, 2.72, 0.22, 0.12, 0.12, 0x1c45c8); };
O.policia = { ...O[1], navyse: (b) => { b.na(FAR).box(0, 0.72, 0.12, 1.815, 0.17, 3.1, 0x1b4fa8).box(0, 0.59, 0.12, 1.815, 0.07, 3.1, 0xe8d21c); rampa(b, 1.5, -0.05, 0.56); mriezka(b, -2.33, 0.6, 0.3); } };
function hasici(jem) {
  const b = new Voz(); kabina(b, -4.25, 2.85, 2.5, jem); b.na(LAK).box(0, 1.95, 1.3, 2.46, 1.9, 5.7, W); b.na(FAR).box(0, 1.12, 1.3, 2.48, 0.16, 5.71, 0xf4f4ee).box(0, 1.3, -3.0, 2.42, 0.14, 2.2, 0xf4f4ee).box(0, 0.98, 1.3, 2.48, 0.09, 5.71, 0xe8d21c); b.na(MAT).box(0, 0.8, 0.5, 0.95, 0.22, 7.2, P).box(0, 0.5, 4.15, 2.3, 0.12, 0.1, 0xc4c8cb);
  if (jem) { for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) { b.box(s * 1.235, 2.05, -0.55 + i * 1.75, 0.02, 1.35, 1.6, 0xa6acb0); for (let j = 0; j < 6; j++) b.box(s * 1.247, 1.5 + j * 0.22, -0.55 + i * 1.75, 0.012, 0.02, 1.58, 0x70767a); } b.rod([s * 0.35, 3.08, -1.3], [s * 0.35, 3.08, 3.9], 0.035, KOV, 6); } for (let i = 0; i < 12; i++) b.rod([-0.35, 3.08, -1.1 + i * 0.44], [0.35, 3.08, -1.1 + i * 0.44], 0.02, KOV, 5); b.box(0, 1.95, 4.16, 1.7, 1.4, 0.02, 0xa6acb0); }
  zadne(b, 4.22, 0.78); rampa(b, 2.97, -3.4, 0.95); mriezka(b, -4.3, 1.05, 0.55); for (const s of [-1, 1]) b.na(s < 0 ? MPR : MLA).box(s * 1.05, 2.98, 4.0, 0.22, 0.16, 0.2, 0x1c45c8); b.kolesa(1.2, [-3.2, 2.3], 0.48, jem, 1); return b.hotovo();
}
/** model druhu k; jem = podrobný */
export function model(k, jem) { return O[k] ? osobne(O[k], jem) : { 2: dodavka, 3: nakladne, 4: autobus, 9: tahac, 10: naves, 11: motorka, 12: traktor, 13: (j) => dodavka(j, sanitka), 14: hasici, 15: (j) => osobne(O.policia, j) }[k](jem); }
