// Shimmns: vozne na zvitky plechu so skladacou plachtou, dva typy podľa verejného katalógu dopravcu: 4668 (päť lôžok, modrá plachta) a 4777 (sedem lôžok, biela plachta).
import { Builder } from '../../build.js';
import { ram, V } from './nakladne.js';
import { hranol } from './laaers.js';
import { y25 } from './sggmrss.js';

const DK = 0x24282a, PO = 0x33383b, OC = 0x8d9394, ZT = 0xe2b51c, CV = 0xc4261d, BI = 0xe9ebe8, CI = 0x16191a, YR = 2.95;
/* K = koniec skrine, lozka = [z, spodok, horná hrana], zv = zvitky [z, výška stredu, polomer], br = hlboká časť rámu [z, z, spodok] */
const T1 = { L: 12.04, K: 5.36, ram: 0x8f9b9f, tma: 0x5f6b70, celo: 0xb9c2c5, pl: 0x1e55b4, pl2: 0x1b4fa9, vn: 0x26406e, lem: 0x9aa3a6, lozka: [-4.06, -2.04, 0, 2.04, 4.06], y0: 1.385, y1: 2.0, zv: [[4.06, 2.383, 0.88], [0, 2.383, 0.88], [-4.06, 2.383, 0.88]], br: [2.05, 0.46, 0.4], tab: [0.62, 0.975, 2.45], koleso: -1.66 };
const T2 = { L: 12.56, K: 5.52, ram: 0x7e3a33, tma: 0x57271f, celo: 0x74352e, pl: 0xe9eae6, pl2: 0xe1e2de, vn: 0xb9bbb6, lem: 0x74352e, lozka: [-4.6, -3.07, -1.53, 0, 1.53, 3.07, 4.6], y0: 1.285, y1: 1.72, zv: [[3.07, 2.275, 0.85], [0, 2.275, 0.85], [-3.07, 2.275, 0.85]], br: [2.25, 1.14, 0.42], tab: [0.72, 1.2, 1.45], koleso: -2.5, stojan: 1 };
/** obrys plachty na jednej strane od spodku po hrebeň; f = o koľko je záhyb zapustený */
const OB = [[1.5, 1.16], [1.5, 2.0], ...Array.from({ length: 9 }, (_, i) => { const a = i / 8 * Math.PI / 2; return [1.5 * Math.cos(a), YR + 1.33 * Math.sin(a)]; })];
const bod = ([x, y], f, z) => [x * f, y > YR ? y - (1 - f) * 1.33 * (y - YR) / 1.33 : y, z];

function shimmns(T) {
  const b = ram(T.L, T.ram, 2.76), { K, ram: R, tma, celo } = T, zl = K - 0.1, W = 1.0;
  // rám: pozdĺžniky, hlboký stred, podlaha a lôžka
  b.box(0, 1.17, 0, 2.7, 0.05, 2 * K, tma); for (const s of [-1, 1]) { const [a, c, y] = T.br; hranol(b, s * 1.2, s * 1.3, [[-a, 0.98], [-c, y], [c, y], [a, 0.98]], R); b.box(s * 1.2, y + 0.01, 0, 0.24, 0.025, 2 * c, R); for (const e of [-1, 1]) b.box(s * 1.306, (y + 1) / 2, e * c, 0.012, 1 - y, 0.05, tma); b.box(s * 1.43, 1.14, 0, 0.08, 0.05, 2 * K, OC);
    b.box(s * 1.31, 0.78, s * -0.72 * (T.stojan ? 1 : 0), 0.012, 0.24, 0.5, CI); for (let i = 0; i < 3; i++) b.box(s * 1.318, 0.71 + i * 0.07, s * -0.72 * (T.stojan ? 1 : 0), 0.004, 0.018, 0.42, BI);
    for (const e of [-1, 1]) b.box(s * 1.4, 0.9, e * (K - 1.75), 0.08, 0.2, 0.14, ZT).rod([s * 1.41, 0.8, e * (K - 1.75) - 0.09], [s * 1.41, 0.8, e * (K - 1.75) + 0.09], 0.032, ZT, 7);
    { const z = s * T.koleso, x = s * 1.42, P = (i) => [x, 0.74 + Math.sin(i / 16 * 6.2832) * 0.2, z + Math.cos(i / 16 * 6.2832) * 0.2]; for (let i = 0; i < 16; i++) b.rod(P(i), P(i + 1), 0.016, CV, 6); for (const i of [3, 8, 14]) b.rod([x, 0.74, z], P(i), 0.012, CV, 5); b.rod([s * 1.2, 0.74, z], [x, 0.74, z], 0.022, DK, 6); } }
  { const Z = T.lozka, q = 0.16; const hrb = (z0, z1, m) => { const P = [[z0, 1.18], [z1, 1.18], [z1, T.y0]]; P.push([m + 0.07, T.y1], [m - 0.07, T.y1], [z0, T.y0]); hranol(b, -1.34, 1.34, P, R); for (const s of [-1, 1]) b.box(s * 1.35, (1.18 + T.y1) / 2 - 0.05, m, 0.03, T.y1 - 1.25, 0.08, tma).box(s * 0.92, T.y1 + 0.035, m, 0.22, 0.07, 0.3, tma); };
    for (let i = 1; i < Z.length; i++) hrb(Z[i - 1] + q, Z[i] - q, (Z[i - 1] + Z[i]) / 2); const k = Z[Z.length - 1], m = (Z[1] - Z[0]) / 2; for (const e of [-1, 1]) { const z = Math.min(K - 0.13, k + m); hranol(b, -1.34, 1.34, [[e * (k + q), 1.18], [e * (K - 0.05), 1.18], [e * (K - 0.05), T.y1], [e * z, T.y1], [e * (k + q), T.y0]], R); }
    for (const z of Z) for (const s of [-1, 1]) b.box(s * 0.6, T.y0 - 0.06, z, 0.5, 0.05, 0.3, DK); }
  // čelá: plech podľa obrysu, trámy, háky plachty, žlté páky
  for (const e of [-1, 1]) { const z = e * K, G = [...OB.map(([x, y]) => [x * 1.02, y + (y > YR ? 0.03 : 0)]), ...OB.slice(0, -1).reverse().map(([x, y]) => [-x * 1.02, y + (y > YR ? 0.03 : 0)])], Q = (x, y, d, w, h, c, f) => b.box(x, y, z + e * d, w, h, c, f);
    for (let j = 0; j < G.length; j++) { const p = G[j], q = G[(j + 1) % G.length]; for (const k of [1, -1]) { const A = [[0, 2.4, z + k * e * 0.04], [...p, z + k * e * 0.04], [...q, z + k * e * 0.04]]; b.tri(...(e * k > 0 ? A : [A[0], A[2], A[1]]), k > 0 ? celo : tma); } b.rod([...p, z], [...q, z], 0.05, celo, 7); }
    for (const x of [-0.56, 0.56]) Q(x, 2.6, 0.1, 0.12, 2.86, 0.12, celo); for (const y of [3.0, 2.12, 1.55]) Q(0, y, 0.08, 2.9, 0.1, 0.08, celo); Q(0, 1.4, 0.05, 0.7, 0.18, 0.02, CI);
    for (const s of [-1, 1]) { for (const y of [2.92, 1.8]) { Q(s * 1.47, y, 0.02, 0.1, 0.16, 0.2, tma); b.rod([s * 1.55, y, z + e * 0.1], [s * 1.55, y + 0.06, z - e * 0.18], 0.028, tma, 7).rod([s * 1.55, y + 0.06, z - e * 0.18], [s * 1.55, y - 0.06, z - e * 0.24], 0.024, tma, 6); } Q(s * 1.0, 1.42, 0.05, 0.08, 0.08, 0.02, CV); }
    b.rod([-e * 1.38, 1.3, z + e * 0.16], [-e * 1.38, 2.0, z + e * 0.16], 0.026, ZT, 7).rod([-e * 1.38, 2.0, z + e * 0.16], [-e * 1.34, 2.9, z + e * 0.13], 0.02, ZT, 7).rod([-e * 1.38, 2.32, z + e * 0.15], [-e * 1.37, 2.55, z + e * 0.145], 0.027, CV, 7); b.rod([e * 1.0, 1.25, z + e * 0.06], [e * 1.0, 1.25, z + e * 0.2], 0.016, ZT, 5).rod([e * 1.0, 1.25, z + e * 0.2], [e * 1.0, 1.95, z + e * 0.2], 0.018, ZT, 6).rod([e * 1.0, 1.95, z + e * 0.2], [e * 1.0, 1.95, z + e * 0.06], 0.016, ZT, 5); }
  if (T.stojan) { const z = T.L / 2 - 0.42, x = 1.12; b.box(x, 1.2, z - 0.05, 0.5, 0.04, 0.4, DK).rod([x, 1.2, z], [x, 2.36, z], 0.026, tma, 8); for (let i = 0; i < 12; i++) { const A = (j) => [x + Math.cos(j / 12 * 6.2832) * 0.18, 2.36, z + Math.sin(j / 12 * 6.2832) * 0.18]; b.rod(A(i), A(i + 1), 0.014, CV, 5); if (i % 4 === 0) b.rod([x, 2.36, z], A(i), 0.01, CV, 5); } } // stojan brzdy na plošinke
  // zvitky
  { const nk = b.nk = new Builder(); nk.casti = []; for (const [z, y, r] of T.zv) { const w = 0.625, kr = (x, q, t, c, n) => { for (let i = 0; i < n; i++) { const A = (j) => [x, y + Math.sin(j / n * 6.2832) * q, z + Math.cos(j / n * 6.2832) * q]; nk.rod(A(i), A(i + 1), t, c, 4); } };
    nk.rod([-w, y, z], [w, y, z], r, 0x9aa0a4, 44).rod([-w - 0.008, y, z], [w + 0.008, y, z], 0.3, 0x24282a, 24); for (const x of [-w - 0.002, w + 0.002]) for (const q of [0.42, 0.56, 0.72]) kr(x, q, 0.007, 0x6d7274, 22); for (const x of [-0.3, 0.3]) kr(x, r + 0.002, 0.016, 0x3a3f42, 26); nk.casti.push(nk.p.length / 3); } }
  // skladacia plachta: dva pevné koncové rámy a zvlnený stred, ktorý sa zloží ako harmonika
  const plat = (z0, z1, f0, f1, c) => { for (const s of [-1, 1]) for (let j = 1; j < OB.length; j++) { const B = (p, f, z) => { const q = bod(p, f, z); return [s * q[0], q[1], q[2]]; }, A = [B(OB[j - 1], f0, z0), B(OB[j - 1], f1, z1), B(OB[j], f1, z1), B(OB[j], f0, z0)]; if (s > 0) A.reverse(); b.quad(...A, c); b.quad(...A.slice().reverse(), T.vn); } };
  const obruc = (z, r, c) => { for (const s of [-1, 1]) for (let j = 1; j < OB.length; j++) { const [p, q] = [OB[j - 1], OB[j]]; b.rod([s * p[0], p[1], z], [s * q[0], q[1], z], r, c, 6); } };
  const od = b.p.length / 3, P = [], vnu = zl - W, posun = 2 * zl - 3.7; let n0 = od; const uloz = (z) => { const n = b.p.length / 3; P.push({ n: n - n0, s: 0, oba: 1, z }); n0 = n; };
  for (const e of [1, -1]) { const zs = e * (zl - W / 2); plat(zs - W / 2, zs + W / 2, 1, 1, T.pl); obruc(e * zl, 0.03, T.lem); obruc(e * vnu, 0.026, T.lem); const [w, y, h] = T.tab, x = 1.508;
    for (const s of [-1, 1]) { if (e < 0) { b.box(s * x, y + h / 2 - 0.02, zs, 0.014, T.stojan ? h : h - 0.6, w, CI); b.box(s * (x + 0.012), 1.42, zs + 0.12, 0.02, 0.2, 0.26, DK).box(s * (x + 0.024), 1.42, zs + 0.12, 0.004, 0.14, 0.18, BI); } else { b.box(s * x, 1.7, zs, 0.014, 0.8, 0.46, CI).box(s * (x + 0.009), 1.82, zs, 0.006, 0.3, 0.3, BI).rod([s * (x + 0.012), 1.82, zs], [s * (x + 0.016), 1.82, zs], 0.13, CV, 18).rod([s * (x + 0.016), 1.82, zs], [s * (x + 0.02), 1.82, zs], 0.095, BI, 18); } for (const k of [-0.3, 0.3]) b.box(s * 1.515, 1.2, zs + k, 0.02, 0.07, 0.14, OC); } uloz(zs); }
  { const n = 18; for (let i = 0; i < n; i++) { const d = 2 * vnu / n, z = -vnu + i * d; plat(z, z + d, i % 2 ? 0.989 : 1, i % 2 ? 1 : 0.989, i % 2 ? T.pl2 : T.pl); if (i % 3 === 1) for (const s of [-1, 1]) b.box(s * 1.51, 1.2, z + d / 2, 0.02, 0.07, 0.14, OC); } uloz(99); }
  b.kryty = { od, typ: 'harmonika', krok: W + 0.1, napisy: 1, posun, vnu, P }; return b;
}
const NAP = (T, cislo, U) => { const z = -(T.K - 0.6), v = T.stojan ? 2.48 : 2.9, x = 1.519; return [['31 56', 0.1, v, z], [cislo, 0.1, v - 0.16, z], ['Shimmns', 0.1, v - 0.32, z], [U[0], 0.075, v - 0.5, z], [U[1], 0.075, v - 0.62, z]].map(([t, H, y, zz]) => [t, H, y, zz, '#f2f4f4', x]); };
export const SHIMMNS = {
  SHI: { ...V('SHI', 'Vozeň na zvitky plechu, modrý', 'Shimmns', 12.04, 3.5, 84800, () => shimmns(T1)), podv: () => y25(), texty: NAP(T1, '4668 031-6', ['12,04 m', '21,5 t']) },
  SHB: { ...V('SHB', 'Vozeň na zvitky plechu, biely', 'Shimmns', 12.56, 3.635, 82200, () => shimmns(T2)), podv: () => y25(), texty: NAP(T2, '4777 154-4', ['12,56 m', '23,7 t']) },
};
