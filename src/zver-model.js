// Modely oviec, koní, diviakov, zajacov, líšok, psov, mačiek, hydiny a vtákov (kravy a srnky sú v modely/zvierata): hladké telá z prierezov, kĺby v krku, bedrách a kolenách. Predok = −z.
// Pohyb počíta grafická karta: chôdza, beh, pasenie, ležanie a let. Farbu srsti má každé zviera vlastnú, škvrny psov a mačiek kreslí shader.
import * as THREE from 'three';

// časť tela: 0 trup, 1 krk, 2 hlava, 3 a 4 predné nohy, 5 a 6 zadné, 7 chvost, 8 a 9 roztiahnuté krídla, 10 zložené krídla, 11 parohy
// povrch: 0 vlastná farba, 1 srsť, 2 druhá farba, 3 srsť so škvrnami druhej farby
const SRST = 1, DRUHA = 2, SKVRNY = 3;

export class Telo {
  constructor(jem) { Object.assign(this, { p: [], c: [], z: [], w: [], i: [], jem }); }
  /** hladká rúra cez prierezy [y, z, polšírka, polvýška, x]; f(u, uhol) môže meniť polomer */
  rura(R, cast, povrch, col, o = {}) {
    if (this.jem && R.length > 2 && !o.hr) { // medzi prierezy sa vloží oblúk, aby telo nebolo hranaté
      const Q = [], K0 = R.length, W = o.w && [], O = o.kol && []; for (let i = 0; i < K0; i++) { Q.push(R[i]); if (W) W.push(o.w[i]); if (O) O.push(o.kol[i]); if (i === K0 - 1) break; const P = [R[Math.max(0, i - 1)], R[i], R[i + 1], R[Math.min(K0 - 1, i + 2)]]; Q.push([0, 1, 2, 3, 4].map((k) => { const [a, b, c, d] = P.map((q) => q[k] || 0), m = (9 * (b + c) - a - d) / 16; return k === 2 || k === 3 ? Math.max(Math.min(b, c) * 0.9, m) : m; })); if (W) W.push((o.w[i] + o.w[i + 1]) / 2); if (O) O.push((o.kol[i] + o.kol[i + 1]) / 2); }
      R = Q; o = { ...o, w: W || undefined, kol: O || undefined };
    }
    const n = o.n || (this.jem ? 12 : 6), b0 = this.p.length / 3, C = new THREE.Color(col ?? 0xffffff), K = R.length;
    R.forEach((r, i) => {
      const a = R[Math.max(0, i - 1)], b = R[Math.min(K - 1, i + 1)], ty = b[0] - a[0], tz = b[1] - a[1], tx = (b[4] || 0) - (a[4] || 0), l = Math.hypot(ty, tz) || 1, ny = -tz / l, nz = ty / l;
      for (let j = 0; j < n; j++) {
        const u = j / n * Math.PI * 2, s = Math.sin(u), k = Math.cos(u), q = o.f ? o.f(i / (K - 1), u, i) : 1, e = o.e || 1, S = Math.sign(s) * Math.abs(s) ** e, D = Math.sign(k) * Math.abs(k) ** e;
        const kr = (r[2] * q) * S; this.p.push((r[4] || 0) + kr * (Math.abs(tx) > l ? 0.4 : 1), r[0] + ny * r[3] * q * D, r[1] + nz * r[3] * q * D);
        const t = o.tien === undefined ? 0.16 : o.tien, sv = 1 - t + t * (0.5 + 0.5 * k * (ny < 0 ? -1 : 1)) * 1.4, v = o.farba ? o.farba(i / (K - 1), u, C) : C; this.c.push(v.r * sv, v.g * sv, v.b * sv); this.z.push(cast, povrch); this.w.push(o.w ? o.w[i] : 1, o.kol ? o.kol[i] : 0);
      }
    });
    for (let i = 1; i < K; i++) for (let j = 0; j < n; j++) { const a = b0 + (i - 1) * n + j, b = b0 + (i - 1) * n + (j + 1) % n, c = b0 + i * n + j, d = b0 + i * n + (j + 1) % n; this.i.push(a, b, c, b, d, c); }
    for (const [i, s] of [[0, 1], [K - 1, -1]]) { const m = this.p.length / 3, r = R[i]; this.p.push(r[4] || 0, r[0], r[1]); const v = o.farba ? o.farba(i / (K - 1), 0, C) : C; this.c.push(v.r * 0.95, v.g * 0.95, v.b * 0.95); this.z.push(cast, povrch); this.w.push(o.w ? o.w[i] : 1, o.kol ? o.kol[i] : 0); for (let j = 0; j < n; j++) { const a = b0 + i * n + j, b = b0 + i * n + (j + 1) % n; if (s > 0) this.i.push(m, b, a); else this.i.push(m, a, b); } }
    return this;
  }
  gula(x, y, z, rx, ry, rz, cast, povrch, col, o = {}) { const m = this.jem ? 5 : 3, R = []; for (let i = 0; i <= m; i++) { const a = i / m * Math.PI, s = Math.max(0.04, Math.sin(a)); R.push([y, z - Math.cos(a) * rz, rx * s, ry * s, x]); } return this.rura(R, cast, povrch, col, { n: this.jem ? 8 : 5, tien: 0.1, ...o }); }
  /** plochý list (ucho, pero, plutva): štvoruholníky z oboch strán, B = [[x, y, z] …] obrys okolo prvého bodu */
  list(B, cast, povrch, col, w = 1) { const C = new THREE.Color(col ?? 0xffffff); for (const s of [0, 1]) { const b0 = this.p.length / 3; for (const q of B) { this.p.push(...q); this.c.push(C.r * (s ? 0.8 : 1), C.g * (s ? 0.8 : 1), C.b * (s ? 0.8 : 1)); this.z.push(cast, povrch); this.w.push(typeof w === 'function' ? w(q) : w, 0); } for (let i = 2; i < B.length; i++) this.i.push(...(s ? [b0, b0 + i, b0 + i - 1] : [b0, b0 + i - 1, b0 + i])); } return this; }
  /** krk sa ohýba plynule od pleca (K) po hlavu (H): o koľko, určuje poloha bodu */
  ohyb(K, H) { const dy = H[0] - K[0], dz = H[1] - K[1], l2 = dy * dy + dz * dz; for (let i = 0; i < this.p.length / 3; i++) if (this.z[2 * i] === 1) { const t = Math.max(0, Math.min(1, ((this.p[3 * i + 1] - K[0]) * dy + (this.p[3 * i + 2] - K[1]) * dz) / l2 * 0.95 + 0.08)); this.w[2 * i] = t * t * (3 - 2 * t); } }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setIndex(this.i); g.computeVertexNormals(); g.setAttribute('zc', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('zp', new THREE.Float32BufferAttribute(this.z.flatMap((_, i) => (i % 2 ? [] : [this.z[i], this.z[i + 1], this.w[i], this.w[i + 1]])), 4)); return g; }
}

/** noha: body [y, z, hrúbka naprieč, hrúbka pozdĺž] od bedra po kopyto; kol = koľký bod je koleno */
function nohy(b, o) {
  for (const [N, c0] of [[o.pn, 3], [o.zn, 5]]) for (const s of [-1, 1]) { const x = s * N.x, k = N.k, R = N.b.map((q, i) => [q[0], q[1], q[2], q[3], x + s * (q[4] || 0) - (i ? 0 : s * q[2] * 0.55)]); b.rura(R, c0 + (s > 0 ? 1 : 0), N.p ?? SRST, N.c, { n: b.jem ? 8 : 5, kol: R.map((_, i) => (i > k ? 1 : i === k ? 0.5 : 0)), tien: 0.05, farba: N.f }); const q = R[R.length - 1]; if (o.kopyto) b.rura([[q[0] + 0.005, q[1], q[2] * 1.12, q[3] * 1.12, q[4]], [0.004, q[1] - q[3] * 0.35, q[2] * 1.35, q[3] * 1.5, q[4]]], c0 + (s > 0 ? 1 : 0), 0, o.kopyto, { n: b.jem ? 7 : 4, kol: [1, 1] }); else if (o.laba) b.gula(q[4], o.laba * 0.8, q[1] - o.laba * 0.7, o.laba * 0.95, o.laba * 0.8, o.laba * 1.5, c0 + (s > 0 ? 1 : 0), N.p ?? SRST, N.c, { kol: Array(b.jem ? 6 : 4).fill(1) }); }
}
/** oči, uši a nozdry na hlave; v súradniciach zdvihnutej hlavy */
function tvar(b, o) { for (const s of [-1, 1]) { b.gula(s * o.oko[0], o.oko[1], o.oko[2], o.oko[3], o.oko[3], o.oko[3] * 1.1, 2, 0, 0x120c08, { n: 6 }); if (o.ucho) b.list(o.ucho.map(([x, y, z]) => [s * x, y, z]), 2, o.uchoP ?? SRST, o.uchoC); if (o.nozdra && b.jem) b.gula(s * o.nozdra[0], o.nozdra[1], o.nozdra[2], o.nozdra[3], o.nozdra[3], o.nozdra[3], 2, 0, 0x1a1210, { n: 5 }); } }
const zmes = (a, b, od, do_) => { const A = new THREE.Color(a), B = new THREE.Color(b), C = new THREE.Color(); return (u) => C.copy(A).lerp(B, Math.max(0, Math.min(1, (u - od) / (do_ - od)))); };

const D = {};
const vlna = (u, a, i) => 1 + 0.045 * Math.sin(a * 7 + i * 2.1) + 0.035 * Math.sin(a * 4 - i * 3.3);
D.ovca = (jem) => {
  const b = new Telo(jem);
  b.rura([[0.62, -0.5, 0.06, 0.08], [0.6, -0.46, 0.15, 0.18], [0.585, -0.34, 0.205, 0.235], [0.57, -0.12, 0.235, 0.255], [0.57, 0.12, 0.245, 0.26], [0.585, 0.32, 0.225, 0.245], [0.6, 0.45, 0.16, 0.185], [0.6, 0.5, 0.06, 0.08]], 0, SRST, null, { n: jem ? 18 : 7, f: jem ? vlna : null, tien: 0.24 });
  b.rura([[0.63, -0.36, 0.13, 0.18], [0.72, -0.47, 0.105, 0.14], [0.82, -0.56, 0.085, 0.1], [0.86, -0.6, 0.06, 0.07]], 1, SRST, null, { w: [0, 0.4, 0.9, 1], f: jem ? vlna : null, tien: 0.2 });
  b.gula(0, 0.905, -0.575, 0.07, 0.045, 0.06, 2, SRST); b.rura([[0.9, -0.56, 0.035, 0.035], [0.875, -0.6, 0.066, 0.072], [0.835, -0.67, 0.056, 0.065], [0.785, -0.75, 0.04, 0.046], [0.765, -0.78, 0.026, 0.028]], 2, DRUHA);
  tvar(b, { oko: [0.06, 0.865, -0.65, 0.012], ucho: [[0.055, 0.885, -0.59], [0.11, 0.9, -0.59], [0.17, 0.855, -0.6], [0.14, 0.835, -0.605], [0.08, 0.85, -0.6]], uchoP: DRUHA, nozdra: [0.017, 0.775, -0.782, 0.007] });
  nohy(b, { kopyto: 0x1c1815, pn: { x: 0.105, k: 2, p: DRUHA, b: [[0.55, -0.32, 0.05, 0.075], [0.4, -0.32, 0.038, 0.045], [0.25, -0.325, 0.026, 0.03], [0.21, -0.32, 0.022, 0.026], [0.05, -0.32, 0.021, 0.025]] }, zn: { x: 0.115, k: 3, p: DRUHA, b: [[0.56, 0.32, 0.06, 0.1], [0.42, 0.33, 0.045, 0.065], [0.33, 0.37, 0.028, 0.04], [0.27, 0.4, 0.023, 0.032], [0.22, 0.395, 0.021, 0.026], [0.05, 0.37, 0.021, 0.025]] } });
  b.gula(0, 0.5, 0.5, 0.035, 0.1, 0.035, 7, SRST);
  return { b, krk: [0.66], krkZ: -0.38, hl: [0.88, -0.585], tl: [0.77, -0.78], pn: [0.52, -0.32, 0.24], zn: [0.52, 0.32, 0.29], pz: 0.4, ch: [0.62, 0.47], lez: 0.27, kr: 0.8 };
};
D.kon = (jem) => {
  const b = new Telo(jem);
  b.rura([[1.18, -0.78, 0.08, 0.12], [1.15, -0.7, 0.18, 0.27], [1.14, -0.5, 0.235, 0.36], [1.12, -0.2, 0.275, 0.355], [1.12, 0.1, 0.285, 0.33], [1.16, 0.36, 0.275, 0.31], [1.2, 0.56, 0.265, 0.29], [1.2, 0.72, 0.2, 0.22], [1.2, 0.79, 0.07, 0.09]], 0, SRST, null, { n: jem ? 16 : 7 });
  b.rura([[1.21, -0.5, 0.17, 0.27], [1.38, -0.68, 0.13, 0.25], [1.55, -0.82, 0.098, 0.185], [1.71, -0.93, 0.082, 0.14], [1.82, -1.0, 0.072, 0.1]], 1, SRST, null, { w: [0, 0.2, 0.6, 0.9, 1] });
  b.rura([[1.93, -0.94, 0.04, 0.045], [1.89, -0.99, 0.085, 0.09], [1.81, -1.08, 0.092, 0.125], [1.69, -1.2, 0.068, 0.095], [1.57, -1.32, 0.053, 0.068], [1.5, -1.39, 0.06, 0.062], [1.47, -1.415, 0.035, 0.035]], 2, SRST, null, { farba: zmes(0xffffff, 0x6a5a50, 0.72, 0.95) });
  if (jem) b.rura([[1.86, -1.095, 0.026, 0.012], [1.755, -1.215, 0.022, 0.012], [1.62, -1.345, 0.012, 0.012]], 2, 0, 0xe8e2d6, { n: 6, tien: 0 }); // lysina
  tvar(b, { oko: [0.084, 1.82, -1.1, 0.019], ucho: [[0.03, 1.92, -0.97], [0.055, 1.99, -0.97], [0.06, 2.07, -0.985], [0.085, 1.98, -0.97], [0.082, 1.92, -0.97]], nozdra: [0.035, 1.51, -1.415, 0.013] });
  const HR = [[1.5, -0.42], [1.68, -0.62], [1.82, -0.78], [1.93, -0.9]]; HR.forEach(([y, z], i) => { if (!i) return; const [y0, z0] = HR[i - 1]; b.list([[0.015, y0, z0], [0.02, y, z], [0.12, y - 0.2, z + 0.01], [0.15, y0 - 0.2, z0 + 0.0]], 1, DRUHA, 0xffffff, [0.1, 0.45, 0.8, 1][i]); }); b.rura([[1.46, -0.38, 0.018, 0.03], [1.66, -0.6, 0.026, 0.045], [1.83, -0.78, 0.026, 0.045], [1.94, -0.92, 0.022, 0.035]], 1, DRUHA, null, { n: 6, w: [0, 0.4, 0.8, 1] }); b.rura([[1.95, -0.95, 0.03, 0.02], [1.86, -1.09, 0.02, 0.02], [1.8, -1.16, 0.008, 0.01]], 2, DRUHA, null, { n: 5 });
  nohy(b, { kopyto: 0x2b2622, pn: { x: 0.15, k: 2, f: zmes(0xffffff, 0x4a4038, 0.55, 0.8), b: [[1.12, -0.5, 0.09, 0.17], [0.86, -0.5, 0.072, 0.1], [0.52, -0.51, 0.046, 0.055], [0.46, -0.505, 0.042, 0.05], [0.2, -0.495, 0.03, 0.036], [0.13, -0.505, 0.04, 0.046], [0.08, -0.52, 0.036, 0.04]] }, zn: { x: 0.155, k: 3, f: zmes(0xffffff, 0x4a4038, 0.55, 0.8), b: [[1.16, 0.54, 0.12, 0.23], [0.92, 0.5, 0.105, 0.17], [0.72, 0.58, 0.062, 0.09], [0.58, 0.68, 0.044, 0.07], [0.5, 0.67, 0.038, 0.05], [0.2, 0.62, 0.031, 0.037], [0.13, 0.61, 0.04, 0.046], [0.08, 0.59, 0.036, 0.04]] } });
  b.rura([[1.36, 0.74, 0.04, 0.04], [1.3, 0.84, 0.05, 0.05], [1.0, 0.92, 0.075, 0.06], [0.7, 0.93, 0.065, 0.05], [0.45, 0.92, 0.015, 0.015]], 7, DRUHA, null, { n: 7 });
  return { b, krk: [1.3], krkZ: -0.52, hl: [1.86, -0.98], tl: [1.49, -1.41], pn: [1.1, -0.5, 0.51], zn: [1.12, 0.52, 0.58], pz: 0.67, ch: [1.35, 0.76], lez: 0.72, kr: 1.7 };
};
D.diviak = (jem) => {
  const b = new Telo(jem); b.rura([[0.55, -0.5, 0.09, 0.14], [0.54, -0.38, 0.165, 0.245], [0.54, -0.16, 0.19, 0.27], [0.52, 0.1, 0.185, 0.23], [0.52, 0.32, 0.16, 0.2], [0.53, 0.46, 0.11, 0.14], [0.53, 0.51, 0.03, 0.05]], 0, SRST, null, { n: jem ? 14 : 6 });
  b.rura([[0.55, -0.38, 0.15, 0.22], [0.55, -0.52, 0.125, 0.185], [0.53, -0.62, 0.105, 0.15]], 1, SRST, null, { w: [0, 0.6, 1] }); b.rura([[0.57, -0.56, 0.09, 0.12], [0.54, -0.66, 0.1, 0.13], [0.49, -0.78, 0.068, 0.09], [0.43, -0.93, 0.042, 0.052], [0.395, -1.02, 0.04, 0.042], [0.39, -1.035, 0.034, 0.036]], 2, SRST, null, { farba: zmes(0xffffff, 0xa08a80, 0.86, 0.95) });
  tvar(b, { oko: [0.083, 0.555, -0.75, 0.011], ucho: [[0.05, 0.63, -0.62], [0.085, 0.72, -0.61], [0.13, 0.76, -0.62], [0.12, 0.66, -0.62], [0.09, 0.61, -0.62]], nozdra: [0.014, 0.395, -1.036, 0.008] }); if (jem) for (const s of [-1, 1]) b.rura([[0.43, -0.93, 0.008, 0.008, s * 0.045], [0.47, -0.95, 0.007, 0.007, s * 0.066], [0.5, -0.94, 0.002, 0.002, s * 0.068]], 2, 0, 0xe9e0c8, { n: 5 });
  if (jem) b.rura([[0.76, -0.44, 0.008, 0.02], [0.8, -0.24, 0.016, 0.03], [0.765, -0.02, 0.014, 0.028], [0.71, 0.18, 0.006, 0.015]], 0, DRUHA, null, { n: 5 });
  nohy(b, { kopyto: 0x14100e, pn: { x: 0.1, k: 2, b: [[0.5, -0.32, 0.06, 0.11], [0.35, -0.32, 0.045, 0.06], [0.2, -0.325, 0.027, 0.032], [0.16, -0.32, 0.024, 0.028], [0.05, -0.32, 0.022, 0.026]] }, zn: { x: 0.1, k: 3, b: [[0.5, 0.33, 0.075, 0.13], [0.36, 0.33, 0.055, 0.08], [0.26, 0.38, 0.03, 0.042], [0.2, 0.41, 0.024, 0.032], [0.16, 0.405, 0.022, 0.027], [0.05, 0.38, 0.021, 0.026]] } });
  b.rura([[0.6, 0.48, 0.012, 0.012], [0.45, 0.54, 0.009, 0.009], [0.34, 0.54, 0.016, 0.016]], 7, SRST, null, { n: 5 });
  return { b, krk: [0.55], krkZ: -0.4, hl: [0.55, -0.6], tl: [0.38, -1.02], pn: [0.48, -0.32, 0.19], zn: [0.48, 0.33, 0.21], pz: 0.41, ch: [0.6, 0.48], lez: 0.22, kr: 0.75 };
};
D.zajac = (jem) => {
  const b = new Telo(jem); b.rura([[0.17, -0.17, 0.02, 0.03], [0.17, -0.14, 0.05, 0.065], [0.175, -0.04, 0.065, 0.08], [0.185, 0.08, 0.08, 0.1], [0.17, 0.17, 0.07, 0.09], [0.15, 0.22, 0.025, 0.035]], 0, SRST, null, { n: jem ? 10 : 5, tien: 0.25 });
  b.rura([[0.19, -0.11, 0.045, 0.06], [0.24, -0.17, 0.035, 0.045]], 1, SRST, null, { w: [0, 1] }); b.rura([[0.275, -0.14, 0.02, 0.02], [0.27, -0.18, 0.036, 0.042], [0.25, -0.225, 0.03, 0.034], [0.235, -0.26, 0.014, 0.017]], 2, SRST); tvar(b, { oko: [0.033, 0.268, -0.2, 0.009], ucho: [[0.012, 0.3, -0.16], [0.012, 0.38, -0.12], [0.03, 0.45, -0.1], [0.045, 0.38, -0.115], [0.03, 0.3, -0.155]] });
  nohy(b, { laba: 0.022, pn: { x: 0.032, k: 1, b: [[0.17, -0.11, 0.022, 0.03], [0.09, -0.115, 0.013, 0.016], [0.02, -0.12, 0.011, 0.013]] }, zn: { x: 0.05, k: 1, b: [[0.17, 0.1, 0.035, 0.075], [0.08, 0.06, 0.024, 0.04], [0.05, 0.13, 0.015, 0.02], [0.02, 0.08, 0.013, 0.02]] } }); b.gula(0, 0.2, 0.225, 0.02, 0.028, 0.022, 7, 0, 0xf0ebe0);
  return { b, krk: [0.2], krkZ: -0.11, hl: [0.26, -0.16], tl: [0.235, -0.26], pn: [0.16, -0.11, 0.09], zn: [0.16, 0.1, 0.07], pz: 0.09, ch: [0.18, 0.2], lez: 0.06, kr: 0.45 };
};
D.pes = (jem) => {
  const b = new Telo(jem); b.rura([[0.46, -0.33, 0.04, 0.06], [0.45, -0.29, 0.085, 0.12], [0.44, -0.18, 0.105, 0.145], [0.455, 0.0, 0.1, 0.12], [0.475, 0.16, 0.085, 0.1], [0.48, 0.27, 0.08, 0.1], [0.48, 0.33, 0.03, 0.045]], 0, SKVRNY, null, { n: jem ? 12 : 6 });
  b.rura([[0.49, -0.23, 0.075, 0.11], [0.57, -0.31, 0.06, 0.082], [0.64, -0.36, 0.055, 0.065]], 1, SRST, null, { w: [0, 0.5, 1] }); b.rura([[0.7, -0.32, 0.03, 0.03], [0.69, -0.36, 0.062, 0.062], [0.665, -0.42, 0.06, 0.062], [0.635, -0.47, 0.034, 0.038], [0.615, -0.535, 0.026, 0.028], [0.61, -0.56, 0.018, 0.018]], 2, SRST, null, { farba: zmes(0xffffff, 0x201814, 0.93, 0.99) });
  tvar(b, { oko: [0.037, 0.688, -0.452, 0.0095], ucho: [[0.035, 0.725, -0.37], [0.065, 0.735, -0.37], [0.1, 0.66, -0.375], [0.085, 0.62, -0.385], [0.058, 0.67, -0.38]], uchoP: DRUHA }); b.rura([[0.555, -0.265, 0.075, 0.098], [0.575, -0.285, 0.073, 0.094]], 1, 0, 0xa8241c, { n: 10, w: [0.4, 0.45] });
  nohy(b, { laba: 0.03, pn: { x: 0.06, k: 1, b: [[0.44, -0.2, 0.04, 0.07], [0.26, -0.195, 0.025, 0.032], [0.12, -0.2, 0.019, 0.023], [0.03, -0.205, 0.02, 0.023]] }, zn: { x: 0.062, k: 2, b: [[0.47, 0.24, 0.048, 0.085], [0.33, 0.22, 0.036, 0.055], [0.19, 0.3, 0.02, 0.029], [0.13, 0.295, 0.018, 0.023], [0.03, 0.27, 0.019, 0.023]] } }); b.rura([[0.53, 0.3, 0.024, 0.024], [0.58, 0.4, 0.022, 0.022], [0.68, 0.47, 0.018, 0.018], [0.76, 0.48, 0.006, 0.006]], 7, SRST, null, { n: 6 });
  return { b, krk: [0.5], krkZ: -0.24, hl: [0.66, -0.36], tl: [0.61, -0.55], pn: [0.42, -0.2, 0.25], zn: [0.44, 0.24, 0.19], pz: 0.29, ch: [0.53, 0.31], lez: 0.24, kr: 0.6 };
};
D.macka = (jem) => {
  const b = new Telo(jem); b.rura([[0.22, -0.18, 0.02, 0.03], [0.215, -0.15, 0.045, 0.058], [0.21, -0.05, 0.055, 0.065], [0.215, 0.08, 0.057, 0.065], [0.22, 0.16, 0.045, 0.055], [0.22, 0.19, 0.015, 0.02]], 0, SKVRNY, null, { n: jem ? 10 : 5 });
  b.rura([[0.235, -0.12, 0.038, 0.05], [0.275, -0.175, 0.033, 0.037]], 1, SRST, null, { w: [0, 1] }); b.rura([[0.315, -0.155, 0.018, 0.018], [0.31, -0.18, 0.042, 0.038], [0.298, -0.215, 0.04, 0.036], [0.285, -0.243, 0.018, 0.018]], 2, SRST); tvar(b, { oko: [0.02, 0.308, -0.232, 0.0065], ucho: [[0.012, 0.335, -0.185], [0.028, 0.378, -0.18], [0.042, 0.325, -0.18]] });
  nohy(b, { laba: 0.015, pn: { x: 0.028, k: 1, b: [[0.2, -0.12, 0.02, 0.032], [0.12, -0.115, 0.013, 0.016], [0.015, -0.12, 0.011, 0.013]] }, zn: { x: 0.032, k: 2, b: [[0.21, 0.13, 0.026, 0.045], [0.14, 0.11, 0.02, 0.03], [0.09, 0.155, 0.012, 0.016], [0.015, 0.135, 0.011, 0.013]] } }); b.rura([[0.245, 0.175, 0.014, 0.014], [0.27, 0.24, 0.013, 0.013], [0.35, 0.28, 0.013, 0.013], [0.42, 0.27, 0.008, 0.008]], 7, SRST, null, { n: 6 });
  return { b, krk: [0.24], krkZ: -0.12, hl: [0.29, -0.17], tl: [0.285, -0.24], pn: [0.19, -0.12, 0.12], zn: [0.19, 0.13, 0.09], pz: 0.155, ch: [0.24, 0.17], lez: 0.1, kr: 0.35 };
};
/** vták: k = mierka, no = výška nôh, zb = zobák [dĺžka, hrúbka, farba], kr = krk */
function vtak(jem, o) {
  const b = new Telo(jem), y = o.y, l = o.l, w = o.w; b.rura([[y + 0.02 * l, -0.52 * l, w * 0.3, w * 0.35], [y, -0.4 * l, w * 0.75, w * 0.8], [y - 0.02 * l, -0.12 * l, w, w * 1.05], [y - 0.02 * l, 0.2 * l, w * 0.8, w * 0.82], [y, 0.45 * l, w * 0.4, w * 0.4], [y, 0.6 * l, w * 0.12, w * 0.12]], 0, SRST, null, { n: jem ? 10 : 5 });
  const [hy, hz] = o.h, r = o.r, kp = o.krkP ?? DRUHA; b.rura(o.krkB || [[y + 0.02 * l, -0.38 * l, w * 0.62, w * 0.62], [(y + hy) / 2 + 0.01, (hz - 0.42 * l) / 2 - 0.02 * l, o.kr, o.kr], [hy, hz, r * 0.75, r * 0.75]], 1, kp, null, { n: jem ? 8 : 5, farba: o.krkF }); b.gula(0, hy, hz - r * 0.3, r, r, r * 1.15, 2, DRUHA); const [zl, zh, zc] = o.zb; b.rura([[hy - r * 0.05, hz - r * 1.1, zh, zh], [hy - r * 0.15, hz - r * 1.2 - zl * 0.6, zh * 0.7, zh * 0.75], [hy - r * 0.3, hz - r * 1.2 - zl, zh * 0.15, zh * 0.15]], 2, 0, zc, { n: 6 });
  for (const s of [-1, 1]) { b.gula(s * r * 0.82, hy + r * 0.2, hz - r * 0.65, r * 0.2, r * 0.2, r * 0.2, 2, 0, 0x0a0808, { n: 5 }); b.rura([[y - w * 0.6, 0.04 * l, o.nh * 2, o.nh * 2, s * w * 0.45], [y * 0.45, 0.07 * l, o.nh, o.nh, s * w * 0.45], [0.008, 0.02 * l, o.nh, o.nh, s * w * 0.45]], s < 0 ? 5 : 6, 0, o.nc, { n: 5 }); b.list([[s * w * 0.45, 0.006, 0.05 * l], [s * w * 0.75, 0.004, -0.1 * l], [s * w * 0.45, 0.004, -0.16 * l], [s * w * 0.15, 0.004, -0.1 * l]], s < 0 ? 5 : 6, 0, o.nc);
    b.rura([[y + w * 0.3, -0.38 * l, w * 0.1, w * 0.35, s * w * 0.8], [y + w * 0.15, -0.1 * l, w * 0.16, w * 0.7, s * w * 0.95], [y + w * 0.12, 0.3 * l, w * 0.12, w * 0.45, s * w * 0.72], [y + w * 0.1, 0.68 * l, w * 0.03, w * 0.08, s * w * 0.3]], 10, SRST, null, { n: 6, farba: zmes(0xffffff, o.kc, 0.55, 0.8) });
    const R = o.roz, H = y + w * 0.5, vk = (q) => Math.abs(q[0]) / R; /* krídlo sa ohýba plynule od pleca po špičku */ b.list([[s * w * 0.4, H, -0.3 * l], [s * R * 0.45, H, -0.42 * l], [s * R * 0.45, H, 0.12 * l], [s * w * 0.4, H, 0.22 * l]], s < 0 ? 8 : 9, SRST, 0xffffff, vk); b.list([[s * R * 0.45, H, -0.42 * l], [s * R * 0.8, H, -0.32 * l], [s * R, H, -0.02 * l], [s * R * 0.78, H, 0.12 * l], [s * R * 0.45, H, 0.12 * l]], s < 0 ? 8 : 9, SRST, o.kc, vk); }
  if (o.navyse) o.navyse(b, jem); if (!o.bezCh) b.list([[0, y + w * 0.1, 0.4 * l], [w * 0.35, y, 0.55 * l], [w * 0.45, y - w * 0.1, 0.92 * l], [-w * 0.45, y - w * 0.1, 0.92 * l], [-w * 0.35, y, 0.55 * l]], 0, SRST, o.cc ?? o.kc);
  return { b, krk: [y], krkZ: -0.4 * l, hl: [hy, hz], tl: [hy - r * 0.3, hz - r * 1.2 - zl], pn: [y, 0, y / 2], zn: [y, 0.04 * l, y * 0.45], pz: 0.07 * l, ch: [y, 0.5 * l], lez: y * 0.7, kr: 0.3, vtak: 1 };
}
D.holub = (j) => vtak(j, { y: 0.135, l: 0.25, w: 0.062, h: [0.225, -0.115], r: 0.024, kr: 0.028, zb: [0.018, 0.006, 0x3a3634], nh: 0.004, nc: 0xb8483a, roz: 0.33, kc: 0x3c4048 });
D.havran = (j) => vtak(j, { y: 0.19, l: 0.36, w: 0.08, h: [0.29, -0.17], r: 0.034, kr: 0.042, zb: [0.05, 0.011, 0x5a5654], nh: 0.006, nc: 0x141416, roz: 0.46, kc: 0xffffff });
D.bocian = (j) => vtak(j, { y: 0.68, l: 0.6, w: 0.13, h: [1.02, -0.38], r: 0.045, kr: 0.035, zb: [0.2, 0.014, 0xc43c22], nh: 0.01, nc: 0xc43c22, roz: 1.02, kc: 0x141416, cc: 0xffffff });
D.kacka = (j) => vtak(j, { y: 0.17, l: 0.36, w: 0.088, h: [0.31, -0.215], r: 0.034, kr: 0.034, zb: [0.055, 0.015, 0xd2a428], nh: 0.006, nc: 0xd8702a, roz: 0.45, kc: 0x6a625a, cc: 0xd8d4ca, navyse: (b) => { for (const s of [-1, 1]) b.list([[s * 0.086, 0.18, 0.02], [s * 0.088, 0.2, 0.03], [s * 0.075, 0.2, 0.1], [s * 0.076, 0.18, 0.09]], 10, 0, 0x2f56a8); } });
D.labut = (j) => vtak(j, { y: 0.42, l: 0.98, w: 0.215, h: [1.02, -0.58], r: 0.048, kr: 0.05, zb: [0.1, 0.022, 0xd8702a], nh: 0.012, nc: 0x26282a, roz: 1.12, kc: 0xffffff, cc: 0xffffff, krkB: [[0.44, -0.38, 0.14, 0.14], [0.5, -0.53, 0.075, 0.08], [0.62, -0.58, 0.05, 0.055], [0.76, -0.53, 0.042, 0.044], [0.9, -0.49, 0.04, 0.042], [1.0, -0.52, 0.04, 0.042], [1.02, -0.575, 0.038, 0.038]], navyse: (b) => { b.gula(0, 1.05, -0.655, 0.014, 0.014, 0.016, 2, 0, 0x141414, { n: 6 }); for (const s of [-1, 1]) b.rura([[0.55, -0.22, 0.03, 0.06, s * 0.15], [0.62, 0.08, 0.06, 0.12, s * 0.17], [0.6, 0.38, 0.05, 0.09, s * 0.12], [0.52, 0.62, 0.01, 0.02, s * 0.05]], 10, SRST, null, { n: 7 }); } });
D.hus = (j) => vtak(j, { y: 0.36, l: 0.62, w: 0.15, h: [0.72, -0.36], r: 0.04, kr: 0.042, zb: [0.065, 0.018, 0xe0802a], nh: 0.011, nc: 0xe0802a, roz: 0.78, kc: 0xf2f0ea, cc: 0xffffff });
D.volavka = (j) => vtak(j, { y: 0.55, l: 0.62, w: 0.11, h: [0.93, -0.36], r: 0.036, kr: 0.028, zb: [0.13, 0.012, 0xd8a03a], nh: 0.009, nc: 0x8a7a5a, roz: 0.92, kc: 0x3c444c, cc: 0x8a939c, krkB: [[0.57, -0.24, 0.07, 0.075], [0.64, -0.36, 0.04, 0.045], [0.74, -0.38, 0.03, 0.033], [0.83, -0.31, 0.027, 0.03], [0.9, -0.31, 0.027, 0.03], [0.93, -0.355, 0.027, 0.028]], navyse: (b) => { b.rura([[0.955, -0.35, 0.02, 0.012], [0.95, -0.26, 0.012, 0.008], [0.925, -0.16, 0.003, 0.003]], 2, 0, 0x16181c, { n: 5 }); } });
/** bobor: vo vode mu vidno hlavu a chrbát, chvost je plochý */
D.bobor = (jem) => {
  const b = new Telo(jem); b.rura([[0.19, -0.3, 0.04, 0.05], [0.19, -0.24, 0.1, 0.105], [0.2, -0.08, 0.145, 0.15], [0.2, 0.12, 0.16, 0.16], [0.18, 0.28, 0.12, 0.12], [0.16, 0.37, 0.04, 0.045]], 0, SRST, null, { n: jem ? 12 : 6, tien: 0.2 });
  b.rura([[0.21, -0.2, 0.1, 0.1], [0.235, -0.31, 0.085, 0.085]], 1, SRST, null, { w: [0, 1] }); b.rura([[0.255, -0.27, 0.05, 0.05], [0.255, -0.33, 0.08, 0.075], [0.24, -0.41, 0.066, 0.06], [0.225, -0.475, 0.04, 0.036], [0.22, -0.495, 0.018, 0.016]], 2, SRST, null, { farba: zmes(0xffffff, 0x1c1512, 0.93, 0.99) });
  tvar(b, { oko: [0.05, 0.285, -0.405, 0.008], ucho: [[0.05, 0.315, -0.31], [0.062, 0.345, -0.305], [0.08, 0.31, -0.3]] }); nohy(b, { laba: 0.022, pn: { x: 0.075, k: 1, b: [[0.17, -0.17, 0.035, 0.045], [0.09, -0.17, 0.022, 0.026], [0.02, -0.18, 0.02, 0.024]] }, zn: { x: 0.09, k: 2, b: [[0.18, 0.18, 0.05, 0.08], [0.1, 0.16, 0.035, 0.05], [0.05, 0.2, 0.024, 0.032], [0.02, 0.19, 0.024, 0.036]] } });
  b.rura([[0.165, 0.35, 0.04, 0.03], [0.15, 0.44, 0.06, 0.016], [0.14, 0.58, 0.075, 0.012], [0.135, 0.7, 0.055, 0.01], [0.135, 0.74, 0.02, 0.006]], 7, 0, 0x2a2420, { n: jem ? 8 : 5 }); return { b, krk: [0.22], krkZ: -0.2, hl: [0.24, -0.33], tl: [0.22, -0.49], pn: [0.16, -0.17, 0.09], zn: [0.17, 0.18, 0.1], pz: 0.18, ch: [0.17, 0.34], lez: 0.11, kr: 0.35 };
};
const hreben = (b, hy, hz, v) => { b.rura([[hy + 0.02, hz - 0.03, 0.004, 0.008], [hy + 0.045 * v, hz - 0.012, 0.005, 0.014 * v], [hy + 0.03 * v, hz + 0.004, 0.005, 0.01], [hy + 0.045 * v, hz + 0.018, 0.005, 0.012 * v], [hy + 0.012, hz + 0.03, 0.003, 0.006]], 2, 0, 0xc0201c, { n: 5, tien: 0 }); b.gula(0, hy - 0.035, hz - 0.034, 0.007, 0.016 * v, 0.008, 2, 0, 0xc0201c, { n: 5 }); };
D.sliepka = (j) => vtak(j, { y: 0.23, l: 0.28, w: 0.098, h: [0.4, -0.155], r: 0.029, kr: 0.036, zb: [0.02, 0.007, 0xd8a83a], nh: 0.006, nc: 0xd2a03a, roz: 0.3, kc: 0xb8b0a8, bezCh: 1, krkP: SRST, navyse: (b) => { hreben(b, 0.4, -0.155, 0.8); for (const s of [-1, 0, 1]) b.list([[0, 0.27, 0.09], [s * 0.03 + 0.012, 0.33, 0.14], [s * 0.045 + 0.01, 0.4, 0.2], [s * 0.045 - 0.02, 0.38, 0.215], [s * 0.02 - 0.01, 0.26, 0.17]], 0, SRST, 0x9a928a); } });
D.kohut = (j) => vtak(j, { y: 0.28, l: 0.31, w: 0.098, h: [0.52, -0.165], r: 0.031, kr: 0.044, zb: [0.022, 0.008, 0xd8a83a], nh: 0.007, nc: 0xd2a03a, roz: 0.34, kc: 0x3a2a24, bezCh: 1, navyse: (b, jem) => { hreben(b, 0.52, -0.165, 1.35); for (let i = 0; i < (jem ? 6 : 3); i++) { const k = i / (jem ? 5 : 2), x = (i % 2 ? 1 : -1) * 0.014 * (1 + k), h = 0.2 - k * 0.13; b.rura([[0.31, 0.11, 0.014, 0.02, x * 0.4], [0.38 + h * 0.8, 0.17 + k * 0.03, 0.013, 0.022, x], [0.36 + h, 0.28 + k * 0.02, 0.011, 0.02, x * 1.4], [0.26 + h * 0.6, 0.37, 0.003, 0.006, x * 1.6]], 0, 0, i % 3 ? 0x14302a : 0x1c2a44, { n: 5 }); } } });
D.liska = (jem) => {
  const b = new Telo(jem); b.rura([[0.35, -0.3, 0.035, 0.05], [0.345, -0.26, 0.066, 0.085], [0.34, -0.14, 0.078, 0.1], [0.345, 0.04, 0.072, 0.085], [0.35, 0.18, 0.066, 0.08], [0.35, 0.26, 0.05, 0.065], [0.35, 0.3, 0.02, 0.03]], 0, SRST, null, { n: jem ? 12 : 6, tien: 0.25 });
  b.rura([[0.37, -0.22, 0.056, 0.078], [0.42, -0.31, 0.047, 0.057], [0.46, -0.36, 0.042, 0.046]], 1, SRST, null, { farba: zmes(0xffffff, 0xffffff, 0, 1) }); b.rura([[0.37, -0.3, 0.03, 0.03], [0.41, -0.355, 0.034, 0.03], [0.44, -0.39, 0.026, 0.02]], 1, DRUHA, null, { n: 7 });
  b.rura([[0.515, -0.33, 0.022, 0.022], [0.505, -0.36, 0.055, 0.047], [0.485, -0.41, 0.05, 0.044], [0.462, -0.46, 0.026, 0.026], [0.445, -0.53, 0.014, 0.016], [0.442, -0.55, 0.01, 0.011]], 2, SRST, null, { farba: zmes(0xffffff, 0x181210, 0.93, 0.99) }); b.rura([[0.462, -0.39, 0.034, 0.024], [0.446, -0.46, 0.019, 0.015], [0.436, -0.53, 0.009, 0.008]], 2, DRUHA, null, { n: 7 });
  tvar(b, { oko: [0.031, 0.5, -0.44, 0.0075], ucho: [[0.012, 0.535, -0.365], [0.022, 0.575, -0.36], [0.042, 0.602, -0.355], [0.062, 0.565, -0.35], [0.06, 0.515, -0.345]], uchoP: SRST, uchoC: 0x4a3a34 }); const f = zmes(0xffffff, 0x2a1d18, 0.45, 0.62);
  nohy(b, { laba: 0.021, pn: { x: 0.042, k: 1, f, b: [[0.34, -0.18, 0.03, 0.055], [0.2, -0.175, 0.018, 0.023], [0.1, -0.18, 0.013, 0.016], [0.022, -0.185, 0.014, 0.016]] }, zn: { x: 0.044, k: 2, f, b: [[0.35, 0.2, 0.036, 0.066], [0.25, 0.185, 0.026, 0.04], [0.15, 0.25, 0.014, 0.02], [0.1, 0.245, 0.013, 0.016], [0.022, 0.225, 0.014, 0.016]] } });
  b.rura([[0.36, 0.28, 0.022, 0.022], [0.33, 0.37, 0.042, 0.042], [0.27, 0.48, 0.056, 0.056], [0.225, 0.565, 0.047, 0.047]], 7, SRST, null, { n: jem ? 9 : 5 }); b.rura([[0.225, 0.565, 0.047, 0.047], [0.195, 0.63, 0.032, 0.032], [0.175, 0.69, 0.006, 0.006]], 7, DRUHA, null, { n: jem ? 9 : 5 });
  return { b, krk: [0.4], krkZ: -0.24, hl: [0.48, -0.36], tl: [0.44, -0.55], pn: [0.32, -0.18, 0.19], zn: [0.33, 0.2, 0.15], pz: 0.245, ch: [0.36, 0.28], lez: 0.19, kr: 0.5 };
};
D.jelen = (jem) => {
  const b = new Telo(jem); b.rura([[1.1, -0.62, 0.05, 0.09], [1.08, -0.55, 0.14, 0.21], [1.07, -0.36, 0.185, 0.29], [1.06, -0.05, 0.205, 0.285], [1.09, 0.25, 0.19, 0.255], [1.12, 0.46, 0.165, 0.225], [1.13, 0.6, 0.08, 0.12], [1.13, 0.64, 0.02, 0.04]], 0, SRST, null, { n: jem ? 14 : 6, tien: 0.22 }); b.gula(0, 1.12, 0.59, 0.12, 0.17, 0.075, 0, DRUHA);
  b.rura([[1.12, -0.47, 0.13, 0.23], [1.32, -0.66, 0.108, 0.17], [1.5, -0.78, 0.085, 0.125], [1.6, -0.84, 0.066, 0.085]], 1, SRST, null, { w: [0, 0.4, 0.8, 1], farba: zmes(0xc8b8a8, 0xffffff, 0, 1) }); if (jem) b.rura([[1.08, -0.62, 0.05, 0.05], [1.2, -0.76, 0.06, 0.06], [1.38, -0.87, 0.045, 0.045], [1.5, -0.9, 0.02, 0.02]], 1, SRST, 0x9a8878, { n: 7 });
  b.rura([[1.69, -0.78, 0.035, 0.035], [1.68, -0.85, 0.072, 0.072], [1.64, -0.95, 0.068, 0.078], [1.58, -1.06, 0.048, 0.058], [1.53, -1.17, 0.038, 0.044], [1.515, -1.21, 0.028, 0.03]], 2, SRST, null, { farba: zmes(0xffffff, 0x1c1512, 0.9, 0.98) }); tvar(b, { oko: [0.064, 1.675, -0.94, 0.013], ucho: [[0.05, 1.72, -0.83], [0.1, 1.78, -0.82], [0.2, 1.8, -0.81], [0.19, 1.72, -0.815], [0.08, 1.68, -0.825]], nozdra: [0.017, 1.525, -1.215, 0.008] });
  for (const s of [-1, 1]) { const P = 0x8a6f52, r = (R) => b.rura(R.map(([x, y, z, w]) => [y, z, w, w, s * x]), 11, 0, P, { n: jem ? 6 : 4, tien: 0.05, hr: 1 }); r([[0.045, 1.71, -0.83, 0.024], [0.12, 1.86, -0.76, 0.022], [0.25, 2.05, -0.66, 0.02], [0.35, 2.28, -0.6, 0.017], [0.37, 2.5, -0.64, 0.006]]); r([[0.07, 1.77, -0.81, 0.016], [0.1, 1.79, -0.95, 0.013], [0.12, 1.9, -1.06, 0.004]]); r([[0.17, 1.94, -0.71, 0.014], [0.2, 1.99, -0.85, 0.011], [0.22, 2.1, -0.94, 0.004]]); r([[0.3, 2.17, -0.63, 0.013], [0.36, 2.24, -0.77, 0.01], [0.38, 2.36, -0.83, 0.004]]); r([[0.35, 2.3, -0.6, 0.012], [0.43, 2.4, -0.52, 0.009], [0.47, 2.52, -0.5, 0.004]]); }
  const f = zmes(0xffffff, 0x8a7a6c, 0.5, 0.8); nohy(b, { kopyto: 0x17120f, pn: { x: 0.105, k: 2, f, b: [[1.02, -0.42, 0.065, 0.13], [0.78, -0.42, 0.05, 0.07], [0.48, -0.43, 0.03, 0.038], [0.43, -0.425, 0.027, 0.034], [0.1, -0.42, 0.023, 0.027], [0.05, -0.43, 0.026, 0.032]] }, zn: { x: 0.11, k: 3, f, b: [[1.06, 0.44, 0.085, 0.18], [0.82, 0.42, 0.07, 0.12], [0.64, 0.5, 0.04, 0.06], [0.52, 0.57, 0.03, 0.045], [0.46, 0.565, 0.027, 0.034], [0.05, 0.53, 0.025, 0.03]] } }); b.gula(0, 1.12, 0.67, 0.03, 0.08, 0.03, 7, SRST);
  return { b, krk: [1.2], krkZ: -0.5, hl: [1.62, -0.82], tl: [1.5, -1.2], pn: [1.0, -0.42, 0.47], zn: [1.02, 0.44, 0.5], pz: 0.56, ch: [1.14, 0.62], lez: 0.62, kr: 1.4 };
};
D.vlk = (jem) => {
  const b = new Telo(jem); b.rura([[0.66, -0.46, 0.045, 0.075], [0.65, -0.4, 0.108, 0.16], [0.63, -0.25, 0.135, 0.195], [0.645, 0.0, 0.12, 0.15], [0.665, 0.22, 0.106, 0.13], [0.665, 0.38, 0.095, 0.12], [0.66, 0.46, 0.03, 0.05]], 0, SRST, null, { n: jem ? 12 : 6, tien: 0.26 }); b.rura([[0.79, -0.38, 0.05, 0.03], [0.8, -0.2, 0.085, 0.04], [0.775, 0.05, 0.08, 0.032], [0.77, 0.3, 0.05, 0.03]], 0, DRUHA, null, { n: 7 });
  b.rura([[0.68, -0.32, 0.1, 0.155], [0.77, -0.43, 0.088, 0.12], [0.84, -0.5, 0.075, 0.09]], 1, SRST, null, { w: [0, 0.5, 1] }); b.rura([[0.93, -0.45, 0.035, 0.035], [0.915, -0.5, 0.085, 0.08], [0.88, -0.58, 0.078, 0.075], [0.84, -0.655, 0.045, 0.046], [0.815, -0.74, 0.034, 0.036], [0.81, -0.78, 0.02, 0.021]], 2, SRST, null, { farba: zmes(0xffffff, 0x181412, 0.92, 0.99) }); if (jem) b.rura([[0.8, -0.6, 0.05, 0.02], [0.79, -0.7, 0.03, 0.02], [0.79, -0.76, 0.012, 0.012]], 2, 0, 0xe4ddd0, { n: 6 });
  tvar(b, { oko: [0.046, 0.905, -0.625, 0.0095], ucho: [[0.03, 0.965, -0.5], [0.05, 1.065, -0.49], [0.088, 0.985, -0.485], [0.07, 0.94, -0.49]] }); nohy(b, { laba: 0.036, pn: { x: 0.075, k: 1, b: [[0.6, -0.28, 0.055, 0.095], [0.36, -0.275, 0.033, 0.042], [0.17, -0.28, 0.024, 0.029], [0.04, -0.285, 0.026, 0.031]] }, zn: { x: 0.078, k: 2, b: [[0.64, 0.33, 0.062, 0.115], [0.46, 0.3, 0.046, 0.075], [0.26, 0.41, 0.026, 0.038], [0.18, 0.405, 0.023, 0.029], [0.04, 0.37, 0.025, 0.03]] } });
  b.rura([[0.69, 0.42, 0.034, 0.034], [0.6, 0.54, 0.05, 0.05], [0.43, 0.61, 0.055, 0.055], [0.29, 0.64, 0.032, 0.032], [0.22, 0.65, 0.008, 0.008]], 7, SRST, null, { n: jem ? 8 : 5, farba: zmes(0xffffff, 0x4a443e, 0.7, 0.95) }); return { b, krk: [0.7], krkZ: -0.34, hl: [0.9, -0.5], tl: [0.82, -0.77], pn: [0.58, -0.28, 0.34], zn: [0.6, 0.33, 0.26], pz: 0.4, ch: [0.69, 0.43], lez: 0.33, kr: 0.85 };
};
D.medved = (jem) => {
  const b = new Telo(jem); b.rura([[0.86, -0.67, 0.09, 0.15], [0.86, -0.57, 0.23, 0.31], [0.88, -0.36, 0.3, 0.4], [0.84, 0.0, 0.31, 0.36], [0.85, 0.35, 0.31, 0.37], [0.85, 0.58, 0.24, 0.3], [0.84, 0.7, 0.08, 0.12]], 0, SRST, null, { n: jem ? 16 : 7, tien: 0.24, f: jem ? vlna : null }); b.gula(0, 1.17, -0.34, 0.17, 0.12, 0.26, 0, SRST);
  b.rura([[0.9, -0.5, 0.23, 0.31], [0.94, -0.72, 0.185, 0.24], [0.95, -0.87, 0.15, 0.185]], 1, SRST, null, { w: [0, 0.55, 1], n: jem ? 13 : 6 }); b.rura([[1.04, -0.82, 0.07, 0.07], [1.02, -0.9, 0.155, 0.15], [0.97, -1.03, 0.142, 0.138], [0.9, -1.14, 0.082, 0.088], [0.86, -1.26, 0.064, 0.066], [0.85, -1.33, 0.036, 0.038]], 2, SRST, null, { n: jem ? 13 : 6, farba: zmes(0xffffff, 0xb89a78, 0.55, 0.8) }); b.gula(0, 0.875, -1.335, 0.032, 0.024, 0.02, 2, 0, 0x141010);
  for (const s of [-1, 1]) b.gula(s * 0.12, 1.14, -0.9, 0.05, 0.055, 0.028, 2, DRUHA); tvar(b, { oko: [0.068, 1.0, -1.12, 0.0115] }); nohy(b, { laba: 0.075, pn: { x: 0.175, k: 1, b: [[0.82, -0.42, 0.12, 0.2], [0.45, -0.42, 0.1, 0.125], [0.22, -0.43, 0.082, 0.092], [0.06, -0.44, 0.082, 0.1]] }, zn: { x: 0.18, k: 2, b: [[0.84, 0.42, 0.135, 0.23], [0.52, 0.38, 0.115, 0.165], [0.28, 0.46, 0.083, 0.1], [0.2, 0.46, 0.08, 0.092], [0.06, 0.44, 0.083, 0.105]] } }); b.gula(0, 0.92, 0.7, 0.05, 0.06, 0.05, 7, SRST);
  return { b, krk: [0.92], krkZ: -0.55, hl: [0.98, -0.88], tl: [0.86, -1.33], pn: [0.75, -0.42, 0.4], zn: [0.78, 0.42, 0.28], pz: 0.46, ch: [0.92, 0.68], lez: 0.42, kr: 1.1 };
};
/** ježko: nízka kopka pichliačov, svetlý ňufák a krátke nohy */
D.jezko = (jem) => {
  const b = new Telo(jem), pich = (u, a, i) => 1 + (Math.cos(a) > -0.35 ? 0.1 * Math.sin(a * 11 + i * 2.3) + 0.06 * Math.sin(a * 5 - i * 4.1) : 0);
  b.rura([[0.075, -0.1, 0.03, 0.03], [0.085, -0.075, 0.06, 0.06], [0.092, -0.01, 0.078, 0.078], [0.088, 0.06, 0.07, 0.07], [0.075, 0.105, 0.035, 0.038], [0.07, 0.118, 0.01, 0.01]], 0, SRST, null, { n: jem ? 16 : 7, f: jem ? pich : null, tien: 0.3 });
  b.rura([[0.075, -0.08, 0.04, 0.04], [0.068, -0.105, 0.034, 0.032]], 1, DRUHA, null, { w: [0, 1] }); b.rura([[0.07, -0.095, 0.034, 0.033], [0.062, -0.125, 0.024, 0.023], [0.053, -0.155, 0.011, 0.011], [0.052, -0.165, 0.006, 0.006]], 2, DRUHA, null, { farba: zmes(0xffffff, 0x120c0a, 0.9, 0.98) });
  tvar(b, { oko: [0.018, 0.074, -0.128, 0.0045], ucho: [[0.02, 0.085, -0.1], [0.03, 0.098, -0.1], [0.036, 0.085, -0.1]], uchoP: DRUHA });
  nohy(b, { laba: 0.01, pn: { x: 0.035, k: 1, p: DRUHA, b: [[0.05, -0.06, 0.014, 0.016], [0.03, -0.06, 0.01, 0.011], [0.008, -0.062, 0.009, 0.01]] }, zn: { x: 0.038, k: 1, p: DRUHA, b: [[0.05, 0.06, 0.016, 0.02], [0.03, 0.062, 0.011, 0.012], [0.008, 0.058, 0.009, 0.011]] } });
  return { b, krk: [0.075], krkZ: -0.08, hl: [0.068, -0.1], tl: [0.052, -0.165], pn: [0.05, -0.06, 0.03], zn: [0.05, 0.06, 0.03], pz: 0.062, ch: [0.07, 0.11], lez: 0.03, kr: 0.12 };
};
/** sova: veľká okrúhla hlava so svetlým závojom, v noci loví nad lúkou */
D.sova = (j) => vtak(j, { y: 0.2, l: 0.33, w: 0.09, h: [0.345, -0.085], r: 0.068, kr: 0.07, zb: [0.014, 0.008, 0x8a7a4a], nh: 0.009, nc: 0xb8a070, roz: 0.52, kc: 0x6a5238, krkP: SRST, navyse: (b) => { for (const s of [-1, 1]) { b.gula(s * 0.028, 0.35, -0.155, 0.032, 0.036, 0.012, 2, 0, 0xe4d8c0, { n: 9 }); b.gula(s * 0.026, 0.355, -0.168, 0.012, 0.012, 0.007, 2, 0, 0x120c08, { n: 7 }); } } });
export const DRUHY_ZV = Object.keys(D);

const HLAV = `attribute vec3 zc; attribute vec4 zp; attribute vec4 im; attribute vec4 iw; attribute vec4 ip; attribute vec3 c1; attribute vec3 c2; uniform vec4 uK, uP, uZ; uniform vec4 uC; varying vec3 vZc; varying vec3 vZ1; varying vec3 vZ2; varying vec4 vZp;
vec3 oX(vec3 p,vec2 o,float a){ float c=cos(a),s=sin(a); p.yz-=o; p=vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c); p.yz+=o; return p; }
vec3 nX(vec3 p,float a){ return oX(p,vec2(0.0),a); }
void pohyb(inout vec3 q,inout vec3 n){ float k=zp.x, hl=iw.z, beh=ip.w>0.5&&ip.w<1.5?1.0:0.0, let_=ip.w>1.5&&ip.w<2.5?1.0:0.0, lez=ip.w>2.5?1.0:0.0;
 if(k>2.5&&k<6.5){ float z=k>4.5?1.0:0.0, sd=(k==4.0||k==6.0)?1.0:0.0, f=iw.x+mix(z*-1.5708+sd*3.1416,z*2.6+sd*0.45,beh), am=iw.y*mix(0.42,0.85,beh); vec4 U=z>0.5?uZ:uP; float kn=max(0.0,cos(f))*iw.y*mix(0.7,1.3,beh)*(z>0.5?-0.75:1.0);
  if(uC.w>0.5){ kn=0.0; } float a=sin(f)*am; if(let_>0.5) a=1.45;
  if(lez>0.5){ q.y=U.x+(q.y-U.x)*0.3; q.z=mix(q.z,U.y+(q.z-U.y)*1.6+(z>0.5?-0.12:-0.2)*uC.z,zp.w); q.x*=1.15; } else { q=oX(q,vec2(U.z,U.w),kn*zp.w); n=nX(n,kn*zp.w); q=oX(q,U.xy,a); n=nX(n,a); } }
 if(k==2.0||k==11.0){ if(k==11.0&&ip.z<0.5) q=vec3(0.0,uK.z,uK.w+0.02); q=oX(q,uK.zw,hl*uC.x); n=nX(n,hl*uC.x); q=oX(q,uK.xy,hl*uC.y); n=nX(n,hl*uC.y); }
 if(k==1.0){ float a=hl*uC.y*zp.z; q=oX(q,uK.xy,a); n=nX(n,a); }
 if(k==7.0) q.x+=sin(iw.x*0.5+ip.y*9.0+uT*(1.3+ip.y))*max(0.0,uP.x-q.y+0.25)*0.16;
 if(k==8.0||k==9.0){ if(let_<0.5) q=vec3(0.0,uP.x,0.0); else { float w=sin(iw.x)*0.75*iw.y+0.12, r=abs(q.x), s=sign(q.x); q.y+=r*sin(w*(0.6+0.7*zp.z)); q.x=s*r*cos(w*0.8); } }
 if(k==10.0&&let_>0.5) q=vec3(0.0,uP.x,0.0);
 if(lez>0.5) q.y-=uC.z; q*=iw.w; float cp=cos(ip.x),sp=sin(ip.x); q=vec3(q.x,q.y*cp-q.z*sp,q.y*sp+q.z*cp); if(beh>0.5) q.y+=abs(sin(iw.x*0.5+0.6))*0.16*uC.z*iw.w; float c=cos(im.w),s=sin(im.w); q=vec3(q.x*c+q.z*s,q.y,-q.x*s+q.z*c)+im.xyz; n=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c); }`.replace('uniform vec4 uC;', 'uniform vec4 uC; uniform float uT;');
export const CAS = { value: 0 };
const SUM = 'float zh(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453); } float zn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(zh(i),zh(i+vec3(1,0,0)),f.x),mix(zh(i+vec3(0,1,0)),zh(i+vec3(1,1,0)),f.x),f.y),mix(mix(zh(i+vec3(0,0,1)),zh(i+vec3(1,0,1)),f.x),mix(zh(i+vec3(0,1,1)),zh(i+vec3(1,1,1)),f.x),f.y),f.z); }';
/** podobný druh používa ten istý program, líšia sa len kĺby */
function material(o) {
  // o koľko sa skloní krk, aby papuľa siahla na zem
  const [ky, kz] = [o.krk[0], o.krkZ], a2 = o.vtak ? -0.5 : 0.5, rot = (p, c, a) => { const y = p[0] - c[0], z = p[1] - c[1]; return [c[0] + y * Math.cos(a) - z * Math.sin(a), c[1] + y * Math.sin(a) + z * Math.cos(a)]; }; let naj = 0, m = 9; for (let a = 0; a > -2.4; a -= 0.02) { const p = rot(rot(o.tl, o.hl, a2), [ky, kz], a), d = Math.abs(p[0] - 0.03); if (d < m) { m = d; naj = a; } }
  const u = { uK: { value: new THREE.Vector4(ky, kz, ...o.hl) }, uP: { value: new THREE.Vector4(o.pn[0], o.pn[1], o.pn[2], o.pn[1]) }, uZ: { value: new THREE.Vector4(o.zn[0], o.zn[1], o.zn[2], o.pz) }, uC: { value: new THREE.Vector4(a2, naj, o.lez, o.vtak ? 1 : 0) }, uT: CAS };
  const V = (s) => { Object.assign(s.uniforms, u); return s.vertexShader.replace('#include <common>', '#include <common>\n' + HLAV); }, mt = new THREE.MeshLambertMaterial({ side: THREE.FrontSide }); mt.onBeforeCompile = (s) => {
    s.vertexShader = V(s).replace('#include <beginnormal_vertex>', 'vec3 zq=position, objectNormal=normal; pohyb(zq,objectNormal);').replace('#include <begin_vertex>', 'vec3 transformed=zq; vZc=zc; vZ1=c1; vZ2=c2; vZp=vec4(position*1.0,zp.y); vZp.x+=ip.y*37.0;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vZc; varying vec3 vZ1; varying vec3 vZ2; varying vec4 vZp;\n' + SUM).replace('#include <color_fragment>', 'vec3 zf=vZc; if(vZp.w>2.5){ float s=zn(vZp.xyz*2.6)*0.75+zn(vZp.xyz*7.0)*0.25; zf*=mix(vZ1,vZ2,smoothstep(0.49,0.515,s)); } else if(vZp.w>1.5) zf*=vZ2; else if(vZp.w>0.5) zf*=vZ1; diffuseColor.rgb=zf;'); };
  const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); d.onBeforeCompile = (s) => { s.vertexShader = V(s).replace('#include <begin_vertex>', 'vec3 zq=position, zm=vec3(0.0,1.0,0.0); pohyb(zq,zm); vec3 transformed=zq; vZc=vZ1=vZ2=vec3(0.0); vZp=vec4(0.0);'); };
  return [mt, d];
}

const PR = [['im', 4], ['iw', 4], ['ip', 4], ['c1', 3], ['c2', 3]], KUS = 200;
/** hromadné kreslenie zvierat; pre každý druh dve podoby: podrobná nablízko a ľahká do diaľky */
export class Zver {
  constructor(scene) { this.scene = scene; this.M = new Map(); }
  siet(k, jem, n) {
    const id = k + (jem ? 1 : 0); let q = this.M.get(id); if (q && q.N >= n) return q; const N = Math.max(12, Math.ceil(n * 1.4)); let z = q; if (!q) { const o = D[k](jem); o.b.ohyb([o.krk[0], o.krkZ], o.hl); const g0 = o.b.geo(), [m, d] = material(o); z = { g0, m, d }; }
    const g = new THREE.InstancedBufferGeometry(); for (const a in z.g0.attributes) g.setAttribute(a, z.g0.attributes[a]); g.setIndex(z.g0.index); const A = {}; for (const [m, s] of PR) { A[m] = new THREE.InstancedBufferAttribute(new Float32Array(N * s), s); A[m].setUsage(THREE.DynamicDrawUsage); g.setAttribute(m, A[m]); }
    if (q) { q.o.geometry.dispose(); q.o.geometry = g; Object.assign(q, { A, N }); return q; } const o = new THREE.Mesh(g, z.m); o.customDepthMaterial = z.d; o.frustumCulled = false; o.castShadow = !!jem; o.receiveShadow = true; this.scene.add(o); q = { ...z, A, N, o }; this.M.set(id, q); return q;
  }
  /** L = [{ k druh, x, y, z, a, f fáza kroku, w krok, hl sklon hlavy, m mierka, p sklon svahu, s vlastné číslo 0–1, par parohy, st 0 chôdza, 1 beh, 2 let, 3 ležanie, c1, c2 }] */
  kresli(L, c, blizko = 90) {
    const ox = Math.round(c.x / KUS) * KUS, oz = Math.round(c.z / KUS) * KUS, S = new Map(); for (const q of L) { const id = q.k + (Math.hypot(q.x - c.x, q.z - c.z) < blizko ? 1 : 0); if (!S.has(id)) S.set(id, []); S.get(id).push(q); }
    for (const [id, q] of this.M) if (!S.has(id)) q.o.visible = false;
    for (const [id, P] of S) { const s = this.siet(P[0].k, id.endsWith('1'), P.length), { im, iw, ip, c1, c2 } = s.A; P.forEach((q, i) => { im.setXYZW(i, q.x - ox, q.y, q.z - oz, q.a); iw.setXYZW(i, q.f || 0, q.w || 0, q.hl || 0, q.m || 1); ip.setXYZW(i, q.p || 0, q.s || 0, q.par ? 1 : 0, q.st || 0); c1.setXYZ(i, ...q.c1); c2.setXYZ(i, ...q.c2); }); s.o.geometry.instanceCount = P.length; for (const a of Object.values(s.A)) a.needsUpdate = true; s.o.position.set(ox, 0, oz); s.o.visible = true; }
  }
  vycisti() { for (const q of this.M.values()) q.o.visible = false; }
}
