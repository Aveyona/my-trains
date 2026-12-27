// Habbillns (štvornápravový) a Hbbillns (dvojnápravový): kryté vozne s dvoma veľkými hliníkovými posuvnými stenami na každej strane. Rozmery sú odmerané z verejného katalógu dopravcu.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { ram, paleta, V } from './nakladne.js';
import { y25 } from './sggmrss.js';

const DK = 0x24282a, PO = 0x33383b, OC = 0x8d9394, ZT = 0xe2b51c, CV = 0xc4261d, BI = 0xe9e6df, Y0 = 1.16;
/* L = dĺžka, l = polovica skrine, O = obrys steny od spodku po strešný nosník, n = polia jednej steny, pas = výška pozdĺžneho pásu, br = [začiatok, koniec, spodok] hlbokej časti rámu */
const HABB = { L: 23.264, l: 11.28, portal: 0.38, O: [[1.44, Y0], [1.44, 3.2], [1.33, 3.6], [1.0, 3.96], [0.4, 4.19]], n: 9, pas: 3.28, br: [6.85, 4.92, 0.42], ram: 0x5d6b66, ste: 0xc3c8c8, plech: 0xaeb3b1, stre: 0xcdd2d2, celo: 0xb4bab8, koleso: -3.1, rad: 17 };
const HBB_ = { L: 15.5, l: 7.36, portal: 0.3, O: [[1.45, Y0], [1.45, 3.26], [1.3, 3.66], [0.97, 4.0], [0.4, 4.2]], n: 6, pas: 3.16, br: [3.3, 2.3, 0.6], ram: 0x3a4346, ste: 0xb7b5a6, plech: 0xa7a493, stre: 0xb5ad98, celo: 0xbdb7a4, koleso: 1.5, rad: 11, os: 4.5 };

function posuvny(T) {
  const b = ram(T.L, T.ram, 2.72), { l, O, celo, ste } = T, w = l - T.portal / 2, W = (l + T.portal / 2) / 2; b.box(0, Y0 + 0.02, 0, 2.8, 0.05, 2 * l - 0.1, 0x4c3a2b);
  // hlboký stred rámu, koľajnica stien so západkami, vzduchojem a ručná brzda
  for (const s of [-1, 1]) { const [a, c, y] = T.br, x = s * 1.27, A = [[x, 0.98, -a], [x, y, -c], [x, y, c], [x, 0.98, a]]; b.quad(...A, T.ram); b.quad(...A.slice().reverse(), T.ram); b.box(s * 1.2, y, 0, 0.2, 0.03, 2 * c, T.ram); b.box(s * 1.45, Y0 - 0.04, 0, 0.12, 0.06, 2 * l, OC); for (let i = -Math.floor(l / 1.9); i <= l / 1.9; i++) b.box(s * 1.45, 1.05, i * 1.9, 0.1, 0.12, 0.28, DK); b.rod([s * 1.36, 0.94, -l * 0.55], [s * 1.36, 0.94, l * 0.55], 0.022, OC, 6);
    for (const z of [-0.6 * l * 0.7, 0.25 * l]) b.box(s * 1.33, 0.86, z, 0.04, 0.12, 0.1, ZT);
    { const z = T.koleso, X = s * 1.34, P = (i) => [X, 0.72 + Math.sin(i / 16 * 6.2832) * 0.19, z + Math.cos(i / 16 * 6.2832) * 0.19]; for (let i = 0; i < 16; i++) b.rod(P(i), P(i + 1), 0.015, CV, 6); for (const i of [1, 6, 12]) b.rod([X, 0.72, z], P(i), 0.012, CV, 5); b.rod([s * 1.2, 0.72, z], [X, 0.72, z], 0.02, DK, 6); }
    if (T.os) for (const e of [-1, 1]) { const q = e * T.os; b.box(s * 1.0, 0.5, q, 0.2, 0.26, 0.3, 0x2d3234).rod([s * 1.1, 0.5, q], [s * 1.14, 0.5, q], 0.1, 0x8a8f91, 12); for (const k of [-1, 1]) b.box(s * 1.0, 0.74, q + k * 0.24, 0.05, 0.62, 0.12, DK).box(s * 1.02, 0.98, q + k * 0.62, 0.1, 0.1, 0.1, DK); for (let i = 0; i < 5; i++) b.box(s * 1.02, 0.7 + i * 0.026, q, 0.1, 0.022, 0.62 + i * 0.16, i % 2 ? 0x55595b : 0x3b4043); } }
  b.rod([-0.5, 0.74, -0.9], [-0.5, 0.74, 0.3], 0.18, PO, 16).box(0.5, 0.74, 0.7, 0.36, 0.3, 0.44, PO).rod([0.5, 0.74, -0.8], [0.5, 0.74, -0.2], 0.12, OC, 14);
  b.box(0, 4.225, 0, 0.84, 0.09, 2 * l, 0xaab0b0).box(0, 4.1, 0, 0.6, 0.16, 2 * l - 0.1, 0x6f7d80); // strešný nosník
  for (const s of [-1, 1]) for (let i = 1; i < O.length; i++) { const p = [s * (O[i - 1][0] - 0.05), O[i - 1][1] - (i > 1 ? 0.03 : 0)], q = [s * (O[i][0] - 0.05), O[i][1] - 0.03], h = T.portal / 2 + 0.06, A = [[p[0], p[1], h], [p[0], p[1], -h], [q[0], q[1], -h], [q[0], q[1], h]]; if (s < 0) A.reverse(); b.quad(...A, celo); b.quad(...A.slice().reverse(), 0x9aa0a0); for (const z of [-h + 0.03, h - 0.03]) b.rod([p[0], p[1], z], [q[0], q[1], z], 0.028, 0x7f8786, 6); } // stredný portál
  // čelá: rám, prostredné pole s priečkami, páky zatvárania od strechy k rohom, žlté držadlá
  for (const e of [-1, 1]) { const z = e * (l - 0.05), G = [...O.map(([x, y]) => [x - 0.01, y]), ...O.slice().reverse().map(([x, y]) => [0.01 - x, y])], Q = (x, y, d, a, h, c, f) => b.box(x, y, z + e * d, a, h, c, f);
    for (let j = 0; j < G.length; j++) { const p = G[j], q = G[(j + 1) % G.length]; for (const k of [1, -1]) { const A = [[0, 2.6, z + k * e * 0.03], [p[0], p[1], z + k * e * 0.03], [q[0], q[1], z + k * e * 0.03]]; b.tri(...(e * k > 0 ? A : [A[0], A[2], A[1]]), k > 0 ? celo : 0x9aa0a0); } if (j < G.length - 1) b.rod([p[0], p[1], z], [q[0], q[1], z], 0.045, 0x7f8786, 6); }
    Q(0, 3.2, 0.05, 2.84, 0.07, 0.05, ste); for (const s of [-1, 1]) { Q(s * 0.5, 2.16, 0.07, 0.13, 2.1, 0.1, ste); const N = (P, r, c) => { for (let i = 1; i < P.length; i++) b.rod(P[i - 1], P[i], r, c, 7); }; N([[s * 0.24, 4.08, z + e * 0.16], [s * 0.62, 2.72, z + e * 0.16], [s * 0.95, 1.78, z + e * 0.13], [s * 1.02, 1.5, z + e * 0.1]], 0.026, OC); Q(s * 1.02, 1.5, 0.08, 0.16, 0.2, 0.06, 0x7f8786); N([[s * 1.3, 1.24, z + e * 0.04], [s * 1.3, 1.24, z + e * 0.13], [s * 1.3, 2.3, z + e * 0.13], [s * 1.3, 2.3, z + e * 0.04]], 0.018, ZT); N([[s * 0.72, 2.1, z + e * 0.04], [s * 0.72, 2.1, z + e * 0.15], [s * 0.72, 1.4, z + e * 0.15], [s * 0.72, 1.4, z + e * 0.04]], 0.018, ZT); Q(s * 0.3, 4.06, 0.1, 0.2, 0.16, 0.14, 0x9aa0a0); }
    for (const y of [1.55, 2.0, 2.75]) Q(0, y, 0.06, 0.88, 0.07, 0.06, ste); b.rod([-0.26, 4.1, z + e * 0.16], [0.26, 4.1, z + e * 0.16], 0.03, OC, 7); }
  // palety po troch vedľa seba, od zadného konca
  { const n = (b.nk = new Builder()); n.casti = []; for (let i = 0; i < T.rad; i++) for (const x of [0.92, 0, -0.92]) { paleta(n, x, Y0 + 0.045, ((T.rad - 1) / 2 - i) * 1.235); n.casti.push(n.p.length / 3); } }
  // posuvné steny musia byť posledné, aby ich hra vedela posúvať
  b.kryty = { od: b.p.length / 3, typ: 'steny', krok: 2 * W, napisy: 1, P: [] };
  for (const s of [-1, 1]) for (const k of [1, -1]) { const n0 = b.p.length / 3, z = k * W, o = k > 0 ? 0.045 : 0, P = O.map(([x, y]) => [s * (x + o), y + o * 0.5]), h = w / 2 - 0.015, B = (y, zz, a, c, d, f, dx = 0) => b.box(s * (O[0][0] + o + dx), y, zz, a, c, d, f);
    for (let i = 1; i < P.length; i++) { const p = P[i - 1], q = P[i], A = [[p[0], p[1], z + h], [p[0], p[1], z - h], [q[0], q[1], z - h], [q[0], q[1], z + h]]; if (s < 0) A.reverse(); b.quad(...A, i === 1 ? T.plech : T.stre); b.quad(...A.slice().reverse(), 0x9da3a2); }
    for (let i = 0; i <= T.n; i++) { const zz = z - h + 0.05 + (2 * h - 0.1) * i / T.n, kr = i % T.n ? 0.07 : 0.1; B(2.2, zz, 0.035, 2.0, kr, ste, 0.012); for (let j = 2; j < P.length; j++) { const p = P[j - 1], q = P[j]; b.rod([p[0], p[1], zz], [q[0], q[1], zz], 0.024, ste, 5); } }
    B(Y0 + 0.09, z, 0.045, 0.2, 2 * h, ste, 0.014); B(T.pas, z, 0.045, 0.16, 2 * h, ste, 0.012 - (T.pas > O[1][1] ? 0.02 : 0)); for (const y of [1.78, 2.22, 2.68]) B(y, z, 0.008, 0.018, 2 * h - 0.1, 0x92979a);
    const krk = z + k * (h - 0.05 - (2 * h - 0.1) / T.n * 0.5), kr2 = krk - k * (2 * h - 0.1) / T.n, pole = (2 * h - 0.1) / T.n - 0.12; // biele polia na nápisy pri čele vozňa
    if (k < 0) { B(2.22, krk, 0.014, 1.84, pole, BI, 0.008); B(2.22, kr2, 0.014, 1.84, pole, BI, 0.008); B(1.5, kr2, 0.006, 0.34, pole - 0.04, 0x1d2224, 0.018); B(1.5, kr2 - 0.2, 0.004, 0.24, 0.3, 0xcfe3e0, 0.022); }
    { const X = s * (O[0][0] + o + 0.016), c = 1.54; b.rod([X, c, krk], [X + s * 0.008, c, krk], 0.21, CV, 22).rod([X, c, krk], [X + s * 0.011, c, krk], 0.175, BI, 22).box(X + s * 0.011, c, krk, 0.006, 0.08, 0.18, DK).rod([X + s * 0.014, c + 0.12, krk - 0.12], [X + s * 0.014, c - 0.12, krk + 0.12], 0.013, CV, 6); }
    for (const y of [1.62, 2.5]) { const X = s * (O[0][0] + o + 0.03), q = z + k * (h - 0.05); b.rod([X, y - 0.14, q], [X + s * 0.05, y - 0.14, q], 0.012, OC, 5).rod([X + s * 0.05, y - 0.14, q], [X + s * 0.05, y + 0.14, q], 0.012, OC, 5).rod([X + s * 0.05, y + 0.14, q], [X, y + 0.14, q], 0.012, OC, 5); }
    b.kryty.P.push({ n: b.p.length / 3 - n0, s, z, sm: -k }); }
  return b;
}
const NAP = (T, R1, cislo, rad, U) => { const w = T.l - T.portal / 2, W = (T.l + T.portal / 2) / 2, h = w / 2 - 0.015, p = (2 * h - 0.1) / T.n, a = -W - (h - 0.05 - p / 2), c = a + p, x = T.O[0][0] + 0.02; return [[R1, 0.13, 2.92, a], [cislo, 0.13, 2.7, a], [rad, 0.13, 2.48, a], [U[0], 0.09, 2.92, c], [U[1], 0.09, 2.72, c], [U[2], 0.09, 2.52, c]].map(([t, H, y, z]) => [t, H, y, z, '#23282b', x]); };
export const POSUVNE = {
  HAB: { ...V('HAB', 'Veľký vozeň s posuvnými stenami', 'Habbillns', 23.264, 8.862, 59000, () => posuvny(HABB)), podv: () => y25(), texty: NAP(HABB, '31 56', '2780 001-6', 'Habbillns', ['23,26 m', '28,8 t', '161 m³']) },
  HBB: { ...V('HBB', 'Dvojnápravový vozeň s veľkými stenami', 'Hbbillns', 15.5, 4.5, 36000, () => posuvny(HBB_)), naprava: true, texty: NAP(HBB_, '21 56', '2457 031-7', 'Hbbillns', ['15,50 m', '16,0 t', '115 m³']) },
};
