// Hadgs: krytý štvornápravový vozeň na voľne sypané obilie. Zrno sa sype tromi poklopmi v streche a vypadáva výsypkami v podlahe na oba boky, bočné dvere sú pri obilí zatvorené. Rozmery sú z verejného katalógu dopravcu.
import { Builder } from '../../build.js';
import { hranol } from './laaers.js';
import { hromada, V } from './nakladne.js';
import { nahoda } from './ludia.js';
import { podvozok26 } from './faccs.js';

const COL = 0x86423b, C2 = 0x753831, TM = 0x552a25, VN = 0xb9bbb5, DK = 0x24282a, PO = 0x33383b, OC = 0x8d9394, ZT = 0xe8c81e, BI = 0xe9ebe8, K = 7.64, N = 8.26, X = 1.4, Y0 = 1.18, Y1 = 3.62;
/** strešné poklopy od zadného konca */
export const POKLOPY = [5.38, 0, -5.38];
const VYS = [7.18, 2.68, 0.85, -0.85, -2.68, -7.18], stre = (x) => Y1 + 0.46 * Math.sqrt(Math.max(0, 1 - (x / 1.46) ** 2));
function hadgs() {
  const b = new Builder(), obe = (A, c, ci = c) => { b.quad(...A, c); b.quad(...A.slice().reverse(), ci); }, R = (P, c = COL, r = 0.02) => { for (let i = 1; i < P.length; i++) b.rod(P[i - 1], P[i], r, c, 7); };
  // skriňa zvnútra svetlá, podlaha s lievikmi, oblúková strecha
  for (const s of [-1, 1]) { const A = [[s * X, Y0 - 0.02, s * K], [s * X, Y0 - 0.02, -s * K], [s * X, Y1, -s * K], [s * X, Y1, s * K]]; b.quad(...A, COL); b.quad(...A.slice().reverse(), VN); } b.box(0, Y0 + 0.02, 0, 2 * X - 0.04, 0.04, 2 * K - 0.04, 0xa4a69f);
  { const n = 14, P = Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * i / n; return [1.46 * Math.cos(a), Y1 + 0.46 * Math.sin(a)]; }); for (let i = 0; i < n; i++) { const p = P[i], q = P[i + 1]; b.quad([...p, K + 0.03], [...p, -K - 0.03], [...q, -K - 0.03], [...q, K + 0.03], C2); b.quad([...q, K], [...q, -K], [...p, -K], [...p, K], VN); for (const e of [-1, 1]) { const z = e * K, T = [[0, Y1, z], [...p, z], [...q, z]]; b.tri(...(e > 0 ? T : [T[0], T[2], T[1]]), COL); b.rod([...p, e * (K + 0.02)], [...q, e * (K + 0.02)], 0.035, TM, 6); } for (let k = -5; k <= 5; k++) b.rod([p[0], p[1] + 0.004, k * 1.35], [q[0], q[1] + 0.004, k * 1.35], 0.014, COL, 4); } }
  // boky: stĺpiky, šikmé vzpery, pozdĺžne rebro, vodidlo dverí, dvoje dverí s kladkami a žltým značením
  for (const s of [-1, 1]) { const B = (x, y, z, w, h, l, c) => b.box(s * (X + x), y, z, w, h, l, c);
    B(0.02, Y1 - 0.02, 0, 0.1, 0.1, 2 * K, COL); B(0.015, 1.24, 0, 0.05, 0.12, 2 * K, COL); B(0.015, 2.28, 0, 0.035, 0.05, 2 * K, C2);
    for (const e of [-1, 1]) { B(0, 2.4, e * (K - 0.04), 0.06, 2.44, 0.08, COL); for (const z of [6.3, 1.66]) B(0.0515, 2.36, e * z, 0.097, 2.36, 0.09, COL); B(0.0315, 2.36, e * 0.46, 0.057, 2.3, 0.07, COL); B(0.03, 2.3, e * 5.4, 0.08, 2.24, 0.06, COL);
      const V2 = (za, zb) => { const A = [s * (X + 0.05), 3.35, e * za], D = [s * (X + 0.05), 1.26, e * zb], d = 0.055; hranol(b, s * (X + 0.005), s * (X + 0.085), [[A[2] - d, A[1]], [A[2] + d, A[1]], [D[2] + d, D[1]], [D[2] - d, D[1]]], COL); }; V2(6.2, 5.47); V2(2.52, 1.73);
      // dvere šírky 2,5 m
      const m = e * 4.0, w = 2.62; B(0.075, 2.3, m, 0.03, 2.16, w, C2); for (const q of [-w / 2 + 0.04, -0.44, 0.44, w / 2 - 0.04]) B(0.105, 2.3, m + q, 0.05, 2.14, 0.07, COL); for (const y of [1.25, 2.28, 3.35]) B(0.1, y, m, 0.045, 0.07, w, COL); for (const q of [-1, 1]) { B(0.133, 1.6, m + q * (w / 2 - 0.05), 0.006, 0.42, 0.08, ZT); b.rod([s * (X + 0.2), 2.48, m + q * 1.18], [s * (X + 0.2), 2.76, m + q * 1.18], 0.014, OC, 6); for (const y of [2.48, 2.76]) b.rod([s * (X + 0.1), y, m + q * 1.18], [s * (X + 0.2), y, m + q * 1.18], 0.014, OC, 5); }
      for (let i = -2; i <= 2; i++) b.rod([s * (X + 0.1), 1.16, m + i * 0.55], [s * (X + 0.17), 1.16, m + i * 0.55], 0.05, C2, 10).box(s * (X + 0.13), 1.22, m + i * 0.55, 0.04, 0.12, 0.05, COL); B(0.12, 1.1, m, 0.12, 0.03, 2.8, TM);
      hranol(b, s * 1.3, s * 1.37, [[e * 6.0, 1.0], [e * 5.45, 0.8], [e * 2.7, 0.8], [e * 2.15, 1.0]], COL); }
    B(0.1, 3.5, 0, 0.16, 0.09, 10.9, COL); B(0.18, 3.45, 0, 0.02, 0.16, 10.9, C2); B(0.0515, 2.28, 0, 0.097, 0.12, 0.42, COL); b.rod([s * (X + 0.1), 2.28, -0.05], [s * (X + 0.14), 2.28, -0.05], 0.05, OC, 10);
    b.box(s * 1.33, 1.08, 0, 0.12, 0.18, 2 * K, COL); B(0.012, 1.75, -6.58, 0.03, 0.26, 0.26, TM); B(0.03, 1.75, -6.58, 0.006, 0.16, 0.11, BI);
    { const z = s * 1.75, x = s * 1.44, P = (i) => [x, 0.86 + Math.sin(i / 16 * 6.2832) * 0.19, z + Math.cos(i / 16 * 6.2832) * 0.19]; for (let i = 0; i < 16; i++) b.rod(P(i), P(i + 1), 0.016, COL, 6); for (const i of [2, 7, 13]) b.rod([x, 0.86, z], P(i), 0.012, COL, 5); b.rod([s * 1.28, 0.86, z], [x, 0.86, z], 0.02, DK, 6); }
    for (const e of [-1, 1]) { R([[s * 1.4, 1.0, e * 4.65], [s * 1.46, 0.98, e * 4.65], [s * 1.46, 0.62, e * 4.65], [s * 1.46, 0.62, e * 4.2], [s * 1.46, 0.98, e * 4.2], [s * 1.4, 1.0, e * 4.2]], COL, 0.02); b.box(s * 1.42, 0.92, e * 6.35, 0.06, 0.2, 0.12, COL).rod([s * 1.43, 0.82, e * 6.25], [s * 1.43, 0.82, e * 6.45], 0.03, COL, 7); } }
  // spodok: hlavný nosník, priečniky, vzduchojem, výsypky pod podlahou
  b.box(0, 1.02, 0, 0.46, 0.28, 2 * K, TM); for (const z of [-6.6, -5.25, -3.6, -1.75, 0, 1.75, 3.6, 5.25, 6.6]) b.box(0, 1.08, z, 2.6, 0.16, 0.12, TM); b.rod([-0.4, 0.72, -1.7], [-0.4, 0.72, -0.4], 0.16, PO, 16).box(0.4, 0.74, 1.6, 0.34, 0.28, 0.42, PO).rod([0.15, 0.68, -4.0], [0.15, 0.68, 4.0], 0.02, OC, 6);
  for (const s of [-1, 1]) for (const z of VYS) { b.box(s * 0.97, 0.98, z, 0.52, 0.06, 0.5, DK); for (const k of [-0.2, 0.2]) b.box(s * 0.97, 0.78, z + k, 0.48, 0.4, 0.02, DK); b.box(s * 0.74, 0.78, z, 0.02, 0.4, 0.4, DK); obe([[s * 0.75, 0.95, z - 0.19], [s * 0.75, 0.95, z + 0.19], [s * 1.18, 0.6, z + 0.19], [s * 1.18, 0.6, z - 0.19]], OC, DK); }
  // strešné otvory a lávka
  for (const z of POKLOPY) b.rod([0, 4.0, z], [0, 4.13, z], 0.34, COL, 24).rod([0, 4.13, z], [0, 4.134, z], 0.3, 0x1a1512, 24); for (const x of [0.5, 0.72]) b.box(x, stre(x) + 0.09, 0, 0.18, 0.03, 13.4, OC); for (let z = -6.6; z <= 6.7; z += 1.2) b.box(0.61, stre(0.61) + 0.03, z, 0.46, 0.09, 0.05, COL);
  // čelá: plech, dva silné stĺpiky, rebro, vetracia mriežka, madlá, nárazníky, hák
  for (const e of [-1, 1]) { const z = e * K, Q = (x, y, d, w, h, t, c) => b.box(x, y, z + e * d, w, h, t, c); { const A = [[-X, 1.0, z], [X, 1.0, z], [X, Y1, z], [-X, Y1, z]]; if (e < 0) A.reverse(); obe(A, COL, VN); }
    for (const x of [-0.5, 0.5]) Q(x, 2.3, 0.0815, 0.2, 2.56, 0.157, COL); Q(0, 2.22, 0.03, 2.7, 0.06, 0.05, COL); Q(0, 3.86, 0.015, 0.72, 0.2, 0.02, TM); for (let i = 0; i < 5; i++) Q(0, 3.785 + i * 0.038, 0.03, 0.68, 0.014, 0.02, COL); for (const s of [-1, 1]) { Q(s * (X - 0.03), 2.3, 0.02, 0.08, 2.62, 0.06, COL); Q(s * 0.95, 1.75, 0.02, 0.05, 0.12, 0.02, TM); }
    { const x = -e * 1.24; R([[x, 1.35, z + e * 0.02], [x, 1.35, z + e * 0.12], [x, 2.5, z + e * 0.12], [x, 2.5, z + e * 0.02]], COL, 0.016); b.box(x, 0.5, z - e * 0.12, 0.38, 0.03, 0.34, DK); for (const k of [-0.16, 0.16]) b.rod([x + k, 0.5, z - e * 0.12], [x + k, 1.0, z - e * 0.12], 0.018, DK, 5); }
    b.box(0, 1.06, z, 2.72, 0.3, 0.1, COL); for (const s of [-1, 1]) b.rod([s * 0.875, 1.06, z], [s * 0.875, 1.06, e * (N - 0.09)], 0.1, COL, 14).box(s * 0.875, 1.06, e * (N - 0.03), 0.46, 0.34, 0.06, 0x3b4043).box(s * 0.875, 1.06, z + e * 0.08, 0.36, 0.32, 0.06, C2);
    b.box(0, 1.03, z + e * 0.07, 0.34, 0.28, 0.06, PO).rod([0, 1.02, z], [0, 0.98, e * (N + 0.04)], 0.045, DK, 8).rod([0, 1.0, e * N], [0, 0.6, e * (N - 0.03)], 0.033, DK, 8); for (const x of [-0.4, 0.4]) b.rod([x, 1.0, z], [x * 0.95, 0.6, e * (N - 0.17)], 0.026, DK, 6); }
  hromada((b.nk = new Builder()), 2.7, 15.1, 3.0, 0.35, 0xd0a951, nahoda(260)); b.nh = 1.7; b.dl = 15.1;
  // klapky výsypiek a strešné poklopy musia byť posledné, hra nimi otáča
  b.kryty = { od: b.p.length / 3, typ: 'klapky', krok: 0.95, tok: 0.17, P: [] };
  for (const s of [-1, 1]) for (const z of VYS) { const n0 = b.p.length / 3; b.box(s * 1.21, 0.77, z, 0.025, 0.38, 0.4, DK); for (const k of [-0.09, 0.09]) b.box(s * 1.225, 0.77, z + k, 0.006, 0.36, 0.09, ZT); b.kryty.P.push({ n: b.p.length / 3 - n0, s, z, X: s * 1.21, Y: 0.96 }); }
  for (const z of POKLOPY) { const n0 = b.p.length / 3; b.rod([0, 4.135, z], [0, 4.175, z], 0.37, C2, 24).rod([0, 4.175, z], [0, 4.2, z], 0.12, OC, 12).box(-0.4, 4.15, z, 0.12, 0.05, 0.16, TM).box(0.39, 4.15, z, 0.1, 0.05, 0.07, OC); b.kryty.P.push({ n: b.p.length / 3 - n0, s: 0, z, X: -0.42, Y: 4.15, str: 2.75 }); }
  return b;
}
export const HAD = { ...V('HAD', 'Krytý vozeň na obilie', 'Hadgs', 16.52, 5.25, 72000, hadgs), podv: podvozok26, texty: [['31 RIV', 0.15, 3.0, -6.95], ['56 SK', 0.15, 2.8, -6.95], ['2601 062-5', 0.15, 2.6, -6.95], ['Hadgs', 0.15, 2.4, -6.95], ['95 m³', 0.1, 2.05, -5.95], ['25,0 t', 0.1, 1.9, -5.95], ['31 56 2601 062-5', 0.075, 1.4, -6.95]].map(([t, h, y, z]) => [t, h, y, z, '#f2f4f4', X + 0.035]) };
