// Sgnss: plošinový vozeň na kontajnery s otvoreným roštom a námorné kontajnery 20 a 40 stôp. Rozmery vozňa sú odmerané z verejného katalógu dopravcu.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { V } from './nakladne.js';
import { y25 } from './sggmrss.js';

const DK = 0x24282a, PO = 0x33383b, OC = 0x8d9394, KV = 0x96897a, K2 = 0x6f6459, TM = 0x54483f, UC = 0xa8743c, BI = 0xe9ebe8, CV = 0xb8241c, CEL = 9.25, H = 1.13;
export const L20 = 6.058, L40 = 12.192;
/** stredy kontajnerov: veľký je pri zadnom konci, malý pri prednom */
export const ZS = [3.045, -6.11];

/** námorný kontajner farby c so stredom v z: vlnité steny, strecha, dvojkrídlové dvere na strane dv, rohové úchyty; spodok je vo výške 1,155 m */
export function kontajner(b, z, c, len = L20, dv = 1) {
  const C = new THREE.Color(c), t = (k) => C.clone().multiplyScalar(k).getHex(), c2 = t(0.8), c3 = t(0.62), y0 = 1.155, y1 = y0 + 2.591, W = 1.219, l = len / 2;
  for (const s of [-1, 1]) { const n = Math.round((len - 0.3) / 0.278), p = (len - 0.3) / n, a = y0 + 0.16, h = y1 - 0.1, X = [W - 0.012, W - 0.048]; // vlny
    for (let i = 0; i < n; i++) { const q = z - l + 0.15 + i * p, S = [[q, X[1]], [q + p * 0.26, X[1]], [q + p * 0.5, X[0]], [q + p * 0.76, X[0]], [q + p, X[1]]]; for (let j = 1; j < 5; j++) { const [u, x0] = S[j - 1], [v, x1] = S[j], A = [[s * x0, a, u], [s * x0, h, u], [s * x1, h, v], [s * x1, a, v]]; if (s < 0) A.reverse(); b.quad(...A, j === 3 ? c : j === 1 ? c2 : t(0.9)); } }
    b.box(s * (W - 0.035), y0 + 0.09, z, 0.07, 0.14, len - 0.3, c2).box(s * (W - 0.035), y1 - 0.06, z, 0.07, 0.09, len - 0.3, c2);
    if (len < 7) for (const q of [-1.03, 1.03]) b.box(s * (W + 0.002), y0 + 0.085, z + q, 0.006, 0.1, 0.34, 0x15181a);
    for (const e of [-1, 1]) { b.box(s * (W - 0.055), (y0 + y1) / 2, z + e * (l - 0.075), 0.11, 2.4, 0.15, c); for (const y of [y0 + 0.059, y1 - 0.059]) b.box(s * (W - 0.081), y, z + e * (l - 0.089), 0.162, 0.118, 0.178, c3).box(s * (W + 0.001), y, z + e * (l - 0.089), 0.004, 0.05, 0.08, 0x101314); }
    b.box(s * (W - 0.004), y1 - 0.42, z - s * (l - 0.75), 0.012, 0.09, 0.62, BI).box(s * (W - 0.004), y1 - 0.56, z - s * (l - 0.62), 0.012, 0.07, 0.36, BI).box(s * (W - 0.004), y1 - 0.7, z - s * (l - 0.7), 0.012, 0.05, 0.5, BI); }
  b.box(0, y1 - 0.045, z, 2.36, 0.03, len - 0.3, t(1.05)); for (let q = -l + 0.4; q < l - 0.2; q += 0.42) b.box(0, y1 - 0.028, z + q, 2.1, 0.012, 0.16, c2); b.box(0, y0 + 0.1, z, 2.3, 0.04, len - 0.3, 0x3a332c); for (let q = -l + 0.5; q < l; q += 0.6) b.box(0, y0 + 0.06, z + q, 2.3, 0.08, 0.05, c3);
  for (const e of [-1, 1]) { const E = z + e * (l - 0.04), Q = (x, y, w, h, d, dz, f) => b.box(x, y, E + e * dz, w, h, d, f); Q(0, y0 + 0.07, 2.12, 0.13, 0.08, 0, c2); Q(0, y1 - 0.06, 2.12, 0.11, 0.08, 0, c2); Q(0, (y0 + y1) / 2, 2.24, 2.36, 0.03, -0.03, c);
    if (e === dv) for (const s of [-1, 1]) { Q(s * 0.555, (y0 + y1) / 2, 1.06, 2.3, 0.03, 0, c); for (let i = 0; i < 4; i++) Q(s * 0.555, y0 + 0.42 + i * 0.56, 0.98, 0.3, 0.012, 0.02, c2); Q(s * 0.012, (y0 + y1) / 2, 0.02, 2.3, 0.02, 0.012, 0x15181a); for (const x of [0.24, 0.74]) { b.rod([s * x, y0 + 0.1, E + e * 0.05], [s * x, y1 - 0.08, E + e * 0.05], 0.017, OC, 7); for (const y of [y0 + 0.2, y0 + 0.9, y1 - 0.5]) Q(s * x, y, 0.08, 0.05, 0.03, 0.04, OC); b.rod([s * x, y0 + 0.86, E + e * 0.07], [s * (x + 0.3), y0 + 0.84, E + e * 0.07], 0.012, OC, 6); } for (let i = 0; i < 4; i++) Q(s * 1.1, y0 + 0.3 + i * 0.66, 0.08, 0.14, 0.04, 0.02, c3); if (s > 0) for (let i = 0; i < 3; i++) Q(0.56, y1 - 0.4 - i * 0.16, 0.5 - i * 0.1, 0.07, 0.006, 0.03, BI); }
    else for (let i = 0; i < 8; i++) Q(-0.98 + i * 0.28, (y0 + y1) / 2, 0.14, 2.3, 0.03, 0, i % 2 ? c : c2); }
}
/** spodná hrana pozdĺžnika [z, y]: nad podvozkami nízky, v strede hlboký */
const SP = [[CEL, 0.9], [5.6, 0.89], [3.77, 0.37], [0, 0.37]];
const UCH = [9.058, 7.527, 5.99, 3.205, 2.926, 1.674, 0.14];
function sgnss() {
  const b = new Builder(), Z = [...SP, ...SP.slice(0, -1).reverse().map(([z, y]) => [-z, y])];
  for (const s of [-1, 1]) {
    for (let i = 1; i < Z.length; i++) { const [z0, y0] = Z[i - 1], [z1, y1] = Z[i], x = s * 1.18, A = [[x, H, z0], [x, y0, z0], [x, y1, z1], [x, H, z1]]; b.quad(...A, i === 1 || i === Z.length - 1 ? K2 : KV); b.quad(...A.slice().reverse(), i === 1 || i === Z.length - 1 ? K2 : KV); b.box(s * 1.09, (y0 + y1) / 2, (z0 + z1) / 2, 0.24, 0.022, Math.hypot(z0 - z1, y0 - y1) + 0.02, K2, 0, -Math.atan2(y0 - y1, z0 - z1)); }
    b.box(s * 1.08, H, 0, 0.26, 0.024, 2 * CEL, K2);
    for (const u of UCH) for (const e of [-1, 1]) { const z = e * u; b.box(s * 1.2, H + 0.012, z, 0.3, 0.026, 0.2, UC).box(s * 1.13, H + 0.05, z, 0.09, 0.06, 0.1, UC).box(s * 1.32, H - 0.06, z, 0.05, 0.15, 0.18, UC); if (u < 3.3) b.box(s * 1.2, (H + 0.38) / 2, z, 0.05, H - 0.4, 0.05, KV); }
    b.box(s * 1.19, 0.86, -s * 4.35, 0.012, 0.26, 0.34, 0x2a2f36).box(s * 1.198, 0.86, -s * 4.35, 0.006, 0.2, 0.27, BI).box(s * 1.19, 0.7, -s * 3.4, 0.012, 0.22, 0.3, 0x3c3733); // tabuľky
    { const x = s * 1.24, z = -2.3, R = 0.17, P = (i) => [x, 0.82 + Math.sin(i / 16 * 6.2832) * R, z + Math.cos(i / 16 * 6.2832) * R]; for (let i = 0; i < 16; i++) b.rod(P(i), P(i + 1), 0.015, CV, 6); for (const i of [4, 9, 15]) b.rod([x, 0.82, z], P(i), 0.012, CV, 5); b.rod([s * 1.17, 0.82, z], [x, 0.82, z], 0.025, DK, 7); }
    for (const e of [-1, 1]) for (const q of [6.5, 7.75]) b.box(s * 1.24, 0.98, e * q, 0.16, 0.12, 0.3, TM); // konzoly na dvíhanie
  }
  // plošina nad podvozkom s výrezmi pre kolesá, za ňou vzpera do V a priečniky roštu
  for (const e of [-1, 1]) { const Q = (x, z, w, d) => b.box(x, H - 0.012, e * z, w, 0.022, d, TM); Q(0, 9.0, 2.1, 0.5); Q(0, 7.1, 0.78, 3.6); Q(0, 7.1, 1.94, 0.6); Q(0, 5.45, 1.94, 0.42); b.box(0, 1.0, e * 7.1, 0.5, 0.26, 4.2, TM).box(0, 1.0, e * 7.1, 2.3, 0.2, 0.44, TM);
    for (const s of [-1, 1]) { const A = [s * 0.12, 5.25], B = [s * 0.98, 4.4], dx = B[0] - A[0], dz = B[1] - A[1]; b.box((A[0] + B[0]) / 2, 1.06, e * (A[1] + B[1]) / 2, 0.16, 0.14, Math.hypot(dx, dz) + 0.08, TM, Math.atan2(dx, e * dz)); }
    for (const [z, w] of [[4.36, 0.1], [3.06, 0.22], [1.674, 0.1], [0.14, 0.12]]) b.box(0, 0.98, e * z, 2.26, 0.26, w, z === 3.06 ? KV : K2); }
  for (const x of [-0.55, 0.55]) b.box(x, 0.9, 0, 0.07, 0.1, 6.1, K2); b.rod([0, 0.86, -5.0], [0, 0.86, 5.0], 0.03, OC, 7).rod([0.2, 0.78, -5.2], [0.2, 0.78, 5.2], 0.022, DK, 6);
  b.rod([-0.62, 0.72, 0.35], [-0.62, 0.72, 1.5], 0.17, PO, 18).box(0.55, 0.74, 0.8, 0.34, 0.3, 0.42, PO).rod([0.5, 0.74, -1.2], [0.5, 0.74, -0.7], 0.12, OC, 14).rod([0.5, 0.74, -0.7], [0.5, 0.74, -0.3], 0.03, OC, 7);
  for (const e of [-1, 1]) { const z = e * CEL; b.box(0, 1.0, z, 2.4, 0.28, 0.1, K2); for (const s of [-1, 1]) { b.rod([s * 0.875, 1.025, z], [s * 0.875, 1.025, e * 9.79], 0.1, DK, 14).box(s * 0.875, 1.025, e * 9.84, 0.46, 0.34, 0.06, 0x3b4043).box(s * 0.875, 1.025, z + e * 0.06, 0.34, 0.3, 0.06, DK); }
    b.box(0, 1.0, z + e * 0.05, 0.34, 0.28, 0.06, PO).rod([0, 1.0, z], [0, 0.96, e * 9.91], 0.045, DK, 8).rod([0, 1.0, e * 9.86], [0, 0.6, e * 9.83], 0.033, DK, 8); for (const x of [-0.4, 0.4]) b.rod([x, 0.98, z], [x * 0.95, 0.6, e * 9.69], 0.026, DK, 6);
    { const x = -e * 1.18, q = z - e * 0.1, T = [[x, 0.5, q], [x, 1.9, q], [x + e * 0.22, 1.9, q], [x + e * 0.22, 1.1, q]]; for (let i = 1; i < 4; i++) b.rod(T[i - 1], T[i], 0.017, 0xe2b51c, 7); b.box(x, 0.5, q, 0.36, 0.03, 0.3, DK); } }
  const nk = (b.nk = new Builder()); nk.casti = []; kontajner(nk, ZS[0], 0xb52a2c, L40, 1); nk.casti.push(nk.p.length / 3); kontajner(nk, ZS[1], 0x1f5f9a, L20, -1); nk.casti.push(nk.p.length / 3); return b;
}
export const SGS = { ...V('SGS', 'Plošinový vozeň s kontajnermi', 'Sgnss', 19.74, 7.1, 64000, sgnss), podv: () => y25(), texty: [['31 56 4575 012-8', 0.12, 0.92, 0.9, '#23282b', 1.19], ['Sgnss   19,74 m   19,8 t', 0.09, 0.72, 0.9, '#23282b', 1.19]] };
