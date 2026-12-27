// Rils (svetlá plachta, oceľové rúry) a Rilns (modrá plachta, oceľové profily): štvornápravové plošinové vozne s posuvnou plachtou, pevnými čelami a 17 pármi klaníc. Rozmery sú z verejného katalógu dopravcu.
import { Builder } from '../../build.js';
import { V } from './nakladne.js';
import { hranol } from './laaers.js';
import { y25 } from './sggmrss.js';

const DK = 0x202427, RA = 0x2b2f32, R2 = 0x3a4043, SI = 0x7f898d, S2 = 0x687276, S3 = 0x99a2a5, OC = 0x8d9394, ZT = 0xe8bd1e, CV = 0xc4261d, BI = 0xe9ebe8, CI = 0x1b1f22, PO = 0x33383b;
const K = 9.33, H = 1.23, X = 1.47, ZL = K - 0.09, W = 1.25, N = 9.95;
/** miesta zväzkov rúr od zadného konca */
export const ZVAZKY = [6.1, 0, -6.1];
/* čisté medzery medzi klanicami od stredu k čelu, klanica má 0,115 m */
const KL = [0]; for (const g of [1.027, 1.278, 0.978, 0.978, 0.978, 0.978, 0.878, 0.778]) KL.push(KL[KL.length - 1] + g + 0.115);
/* OB = obrys plachty na jednej strane od spodku po hrebeň, YR = kde sa začína oblúk, n = polí plachty, hl = hĺbka záhybov, lem = oblúky plachty, naklad = jeden zväzok */
const RILS = { YR: 3.27, OB: [[X, 1.1], [X, 2.2], ...Array.from({ length: 10 }, (_, i) => { const a = i / 9 * Math.PI / 2; return [X * Math.cos(a), 3.27 + 0.9 * Math.sin(a)]; })], n: 28, hl: 0.991, pl: 0xc9cbc3, pl2: 0xc4c6be, vn: 0xb3b5ae, lem: S3, naklad: zvazok };
const RILNS = { YR: 2.95, OB: [[X, 1.1], [X, 2.1], [X, 2.95], [1.41, 3.26], [1.23, 3.6], [1.02, 3.82], [0.72, 4.0], [0.38, 4.12], [0, 4.17]], n: 26, hl: 0.983, pl: 0x2b69a8, pl2: 0x25609c, vn: 0x1f78c4, lem: 0xa9947c, naklad: profily };
/** zväzok 6 m rúr: 6, 5 a 6 rúr v troch radoch na drevených podkladoch, stiahnutý páskami */
function zvazok(b, z) {
  const r = 0.158, F = [0x6d7579, 0x646c70, 0x767e82], D = 5.9;
  for (const q of [-2.1, 0, 2.1]) b.box(0, H + 0.065, z + q, 1.94, 0.08, 0.12, 0xb08d55);
  for (let v = 0; v < 3; v++) { const n = v % 2 ? 5 : 6, y = H + 0.105 + r + v * r * 1.735; for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * r * 2.02; b.rod([x, y, z - D / 2], [x, y, z + D / 2], r, F[(i + v) % 3], 18); for (const e of [-1, 1]) b.rod([x, y, z + e * D / 2], [x, y, z + e * (D / 2 + 0.004)], r * 0.9, 0x15181a, 18); } }
  const y0 = H + 0.105, y1 = y0 + 2 * r + 2 * r * 1.735 + 0.004; for (const q of [-2.5, -0.9, 0.9, 2.5]) { b.box(0, y1, z + q, 1.75, 0.006, 0.035, DK); for (const s of [-1, 1]) b.box(s * 0.965, (y0 + y1) / 2, z + q, 0.006, y1 - y0 - 0.2, 0.035, DK); }
}
/** tri zväzky štvorcových profilov vedľa seba v dvoch vrstvách, dĺžka 6 m */
function profily(b, z) {
  const D = 5.9, a = 0.118, n = 5, m = 3, w = n * a, F = [0x7a5648, 0x6f5145, 0x5f6b72];
  for (const q of [-2.1, 0, 2.1]) b.box(0, H + 0.065, z + q, 1.94, 0.08, 0.12, 0xb08d55);
  for (let v = 0; v < 2; v++) { const y0 = H + 0.105 + v * (m * a + 0.06); if (v) for (const q of [-2.1, 0, 2.1]) b.box(0, y0 - 0.03, z + q, 1.9, 0.06, 0.08, 0xb08d55);
    for (let k = -1; k <= 1; k++) { const x0 = k * (w + 0.045), c = F[(k + 1 + v) % 3]; b.box(x0, y0 + m * a / 2, z, w - 0.01, m * a - 0.01, D - 0.02, c);
      for (let i = 0; i < n; i++) { const x = x0 + (i - (n - 1) / 2) * a; b.box(x, y0 + m * a - 0.004, z, a - 0.012, 0.012, D, c); for (let j = 0; j < m; j++) for (const e of [-1, 1]) b.box(x, y0 + (j + 0.5) * a, z + e * D / 2, a - 0.012, a - 0.012, 0.014, c).box(x, y0 + (j + 0.5) * a, z + e * (D / 2 + 0.006), a - 0.036, a - 0.036, 0.006, 0x15181a); }
      for (let j = 0; j < m; j++) for (const s of [-1, 1]) b.box(x0 + s * (w / 2 - 0.004), y0 + (j + 0.5) * a, z, 0.012, a - 0.012, D, c);
      for (const q of [-2.5, -0.9, 0.9, 2.5]) { b.box(x0, y0 + m * a + 0.004, z + q, w + 0.006, 0.006, 0.03, DK); for (const s of [-1, 1]) b.box(x0 + s * (w / 2 + 0.004), y0 + m * a / 2, z + q, 0.006, m * a, 0.03, DK); } } }
}
function rils(T0) {
  const { OB, YR } = T0;
  const b = new Builder(), obe = (A, c, ci = c) => { b.quad(...A, c); b.quad(...A.slice().reverse(), ci); };
  // rám: hlavný nosník s hlbokým stredom, priečniky, pozdĺžniky s vreckami klaníc
  b.box(0, 1.0, 0, 0.42, 0.3, 2 * K, RA); for (let z = -8.4; z <= 8.4; z += 1.4) b.box(0, 1.08, z, 2.6, 0.14, 0.1, RA);
  for (const s of [-1, 1]) {
    hranol(b, s * 1.2, s * 1.28, [[-6.1, 0.94], [-3.3, 0.42], [3.3, 0.42], [6.1, 0.94], [6.1, 1.0], [-6.1, 1.0]], RA); b.box(s * 1.2, 0.42, 0, 0.22, 0.03, 6.6, RA).box(s * 1.28, 1.03, 0, 0.14, 0.13, 2 * K, R2).box(s * 1.38, 1.19, 0, 0.1, 0.09, 2 * K - 0.1, S2); for (const z of [-3.3, -1.1, 1.1, 3.3]) b.box(s * 1.286, 0.71, z, 0.012, 0.56, 0.05, R2);
    for (const z of [-2.1, 2.1]) b.box(s * 1.295, 0.74, z, 0.012, 0.3, 0.5, CI); for (let i = 0; i < 3; i++) b.box(s * 1.303, 0.66 + i * 0.075, s * 2.1, 0.004, 0.02, 0.4, BI);
    for (const e of [-1, 1]) { const z = e * 5.7; b.box(s * 1.42, 0.95, z, 0.06, 0.2, 0.12, ZT).rod([s * 1.43, 0.84, z - 0.1], [s * 1.43, 0.84, z + 0.1], 0.03, ZT, 7); }
    { const z = s * 4.2, x = s * 1.42, P = (i) => [x, 0.78 + Math.sin(i / 16 * 6.2832) * 0.18, z + Math.cos(i / 16 * 6.2832) * 0.18]; for (let i = 0; i < 16; i++) b.rod(P(i), P(i + 1), 0.015, CV, 6); for (const i of [0, 5, 11]) b.rod([x, 0.78, z], P(i), 0.012, CV, 5); b.rod([s * 1.28, 0.78, z], [x, 0.78, z], 0.02, DK, 6); }
    // klanice, vnútorný rozostup 2,06 m, výška 1,17 m
    for (const k of KL) for (const e of k ? [-1, 1] : [1]) { const z = e * k; b.box(s * 1.09, H + 0.585, z, 0.1, 1.17, 0.115, S3).box(s * 1.09, H + 1.175, z, 0.106, 0.012, 0.12, S2).box(s * 1.2, H + 0.03, z, 0.26, 0.03, 0.16, S2); }
  }
  // drevená podlaha a oceľové lišty pod klanicami
  { const F = [0xbdae92, 0xb09f80, 0xc6b89c, 0xa89879], n = 72, d = 2 * (K - 0.05) / n; b.box(0, 1.17, 0, 2.6, 0.03, 2 * K - 0.1, 0x4a3f30); for (let i = 0; i < n; i++) b.box(0, 1.205, -K + 0.05 + (i + 0.5) * d, 2.68, 0.05, d - 0.01, F[(i * 7 + (i >> 2)) % 4]); for (const k of KL) for (const e of k ? [-1, 1] : [1]) b.box(0, 1.206, e * k, 2.68, 0.056, 0.13, S2); }
  b.rod([-0.55, 0.72, -0.8], [-0.55, 0.72, 0.5], 0.18, PO, 18).box(0.5, 0.74, 0.9, 0.34, 0.3, 0.42, PO).rod([0.5, 0.74, -0.6], [0.5, 0.74, -0.1], 0.12, OC, 14).rod([0.2, 0.66, -5.8], [0.2, 0.66, 5.8], 0.022, DK, 6);
  // čelá: plech s oblúkom, dva zvislé nosníky, priečniky, tyč zatvárania s hákmi, žlté páky
  for (const e of [-1, 1]) {
    const z = e * K, T = [...OB.map(([x, y]) => [x + 0.02, y + (y > YR ? 0.04 : 0)]), ...OB.slice(0, -1).reverse().map(([x, y]) => [-x - 0.02, y + (y > YR ? 0.04 : 0)])], Q = (x, y, d, w, h, c, f) => b.box(x, y, z + e * d, w, h, c, f), P = (A, r, c) => { for (let i = 1; i < A.length; i++) b.rod([A[i - 1][0], A[i - 1][1], z + e * A[i - 1][2]], [A[i][0], A[i][1], z + e * A[i][2]], r, c, 6); };
    for (let j = 0; j < T.length; j++) { const p = T[j], q = T[(j + 1) % T.length]; for (const k of [1, -1]) { const A = [[0, 2.4, z + k * e * 0.035], [...p, z + k * e * 0.035], [...q, z + k * e * 0.035]]; b.tri(...(e * k > 0 ? A : [A[0], A[2], A[1]]), k > 0 ? SI : S2); } if (j < T.length - 1) b.rod([...p, z], [...q, z], 0.05, SI, 7); }
    for (const x of [-0.56, 0.56]) Q(x, 2.55, 0.09, 0.11, 3.0, 0.11, SI); for (const s of [-1, 1]) Q(s * 1.42, 2.2, 0.07, 0.1, 2.2, 0.09, SI); for (const y of [3.12, 2.28, 1.66]) Q(0, y, 0.065, 2.8, 0.07, 0.07, SI);
    P([[-1.5, 2.98, 0.13], [1.5, 2.98, 0.13]], 0.02, S3); P([[0.1, 2.98, 0.15], [0.16, 2.0, 0.16]], 0.018, OC); for (const s of [-1, 1]) { for (const y of [2.95, 1.75]) { Q(s * 1.52, y, 0.02, 0.08, 0.16, 0.16, S2); P([[s * 1.56, y, 0.08], [s * 1.56, y + 0.07, -0.16], [s * 1.56, y - 0.05, -0.22]], 0.024, S2); } Q(s * 1.42, 1.62, 0.125, 0.05, 0.24, 0.03, ZT); Q(s * 1.05, 1.86, 0.045, 0.08, 0.08, 0.02, CV); P([[s * 1.12, 1.2, 0.04], [s * 1.12, 1.2, 0.17], [s * 1.12, 2.0, 0.17], [s * 1.2, 2.0, 0.04]], 0.016, S3); }
    b.box(0, 1.06, z, 2.7, 0.3, 0.12, R2); for (const s of [-1, 1]) b.rod([s * 0.875, 1.06, z], [s * 0.875, 1.06, e * (N - 0.07)], 0.12, S2, 16).box(s * 0.875, 1.06, e * (N - 0.035), 0.5, 0.36, 0.06, 0x3b4043).box(s * 0.875, 1.06, z + e * 0.08, 0.38, 0.34, 0.05, R2);
    b.box(0, 1.03, z + e * 0.08, 0.34, 0.28, 0.06, PO).rod([0, 1.02, z], [0, 0.98, e * (N + 0.04)], 0.045, DK, 8).rod([0, 1.0, e * N], [0, 0.6, e * (N - 0.03)], 0.033, DK, 8); for (const x of [-0.4, 0.4]) b.rod([x, 0.98, z], [x * 0.95, 0.58, e * (N - 0.18)], 0.026, DK, 6);
    { const x = -e * 1.2, q = z - e * 0.1; b.box(x, 0.5, q, 0.36, 0.03, 0.32, DK); for (const k of [-0.16, 0.16]) b.rod([x + k, 0.5, q], [x + k, 0.95, q], 0.018, DK, 5); }
  }
  { const n = (b.nk = new Builder()); n.casti = []; for (const z of ZVAZKY) { T0.naklad(n, z); n.casti.push(n.p.length / 3); } }
  // plachta: dva pevné koncové rámy a stred, ktorý sa zloží
  const bod = ([x, y], f, z) => [x * f, y > YR ? y - (1 - f) * (y - YR) : y, z], od = b.p.length / 3, P = [], vnu = ZL - W; let n0 = od; const uloz = (z) => { const n = b.p.length / 3; P.push({ n: n - n0, s: 0, oba: 1, z }); n0 = n; };
  const plat = (z0, z1, f0, f1, c) => { for (const s of [-1, 1]) for (let j = 1; j < OB.length; j++) { const B = (p, f, z) => { const q = bod(p, f, z); return [s * q[0], q[1], q[2]]; }, A = [B(OB[j - 1], f0, z0), B(OB[j - 1], f1, z1), B(OB[j], f1, z1), B(OB[j], f0, z0)]; if (s > 0) A.reverse(); obe(A, c, T0.vn); } };
  const obruc = (z, r, c, d = 0) => { for (const s of [-1, 1]) for (let j = 1; j < OB.length; j++) { const [p, q] = [OB[j - 1], OB[j]]; b.rod([s * (p[0] - d), p[1] - (p[1] > YR ? d : 0), z], [s * (q[0] - d * (q[0] > 0.1 ? 1 : 0)), q[1] - (q[1] > YR ? d : 0), z], r, c, 5); } };
  for (const e of [1, -1]) { const zs = e * (ZL - W / 2); plat(zs - W / 2, zs + W / 2, 1, 1, T0.pl); obruc(e * ZL, 0.028, S3); obruc(e * vnu, 0.02, T0.lem, 0.02);
    for (const s of [-1, 1]) { const zt = zs + e * 0.02, x = s * (X + 0.012); if (e < 0) { b.box(x, 2.42, zt, 0.018, 1.5, 0.98, CI).box(s * (X + 0.023), 1.94, zt, 0.004, 0.4, 0.84, BI); for (let i = 1; i < 4; i++) b.box(s * (X + 0.026), 1.94, zt - 0.42 + i * 0.21, 0.003, 0.4, 0.01, CI); b.box(s * (X + 0.026), 1.94, zt, 0.003, 0.01, 0.84, CI); }
      else { b.box(x, 1.72, zt, 0.018, 0.42, 0.4, CI).rod([s * (X + 0.02), 1.72, zt], [s * (X + 0.026), 1.72, zt], 0.14, CV, 20).rod([s * (X + 0.026), 1.72, zt], [s * (X + 0.03), 1.72, zt], 0.1, BI, 20).box(s * (X + 0.032), 1.72, zt, 0.004, 0.05, 0.11, DK); }
      for (const k of [-0.35, 0.35]) b.box(s * (X + 0.012), 1.16, zs + k, 0.02, 0.06, 0.1, OC); } uloz(zs); }
  { const n = T0.n, d = 2 * vnu / n; for (let i = 0; i < n; i++) { const z = -vnu + i * d; plat(z, z + d, i % 2 ? T0.hl : 1, i % 2 ? 1 : T0.hl, i % 2 ? T0.pl2 : T0.pl); if (i && i % 2 === 0) obruc(z, 0.016, T0.lem, 0.022); if (i % 2) for (const s of [-1, 1]) b.box(s * (X + 0.008), 1.15, z + d / 2, 0.02, 0.06, 0.08, OC); } uloz(99); }
  b.kryty = { od, typ: 'harmonika', krok: W + 0.1, napisy: 1, rych: 4, posun: 2 * vnu - 2.6, vnu, P }; return b;
}
const T = (t, h, y) => [t, h, y, -(ZL - W / 2 + 0.02), '#f2f4f4', X + 0.024];
export const RIS = { ...V('RIS', 'Plošinový vozeň s posuvnou plachtou', 'Rils', 19.9, 7.43, 51500, () => rils(RILS)), podv: () => y25(), texty: [T('31 RIV', 0.13, 3.03), T('56 SK', 0.13, 2.85), T('3540 027-0', 0.13, 2.67), T('Rils', 0.13, 2.49), T('19,9 m   25,0 t', 0.075, 2.3)] };
export const RIL = { ...V('RIL', 'Plošinový vozeň s modrou plachtou', 'Rilns', 19.9, 7.43, 58000, () => rils(RILNS)), podv: () => y25(), texty: [T('31 RIV', 0.13, 3.03), T('56 SK', 0.13, 2.85), T('3552 051-5', 0.13, 2.67), T('Rilns', 0.13, 2.49), T('19,9 m   26,0 t', 0.075, 2.3)] };
