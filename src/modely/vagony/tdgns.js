// Tdgns: dvojnápravový výsypný vozeň na obilie s odklápacou strechou. Zrno sa sype zhora a vypadáva dvomi výsypkami na každý bok. Rozmery sú odmerané z verejného katalógu dopravcu.
import { Builder } from '../../build.js';
import { hranol } from './laaers.js';
import { hromada, V } from './nakladne.js';
import { nahoda } from './ludia.js';
import { os2 } from './nakladne2.js';

const COL = 0x5a3d36, TM = 0x3f2b27, SV = 0x64463e, VN = 0x7d665c, DK = 0x24282a, PO = 0x33383b, OC = 0x8d9394, ZT = 0xe8c81e, CV = 0xb3282a, BI = 0xe9ebe8, PL = 0xc6cbc7, N = 4.82, CEL = 4.2, ZV = 1.79;
/* prstence násypky zhora nadol [výška, polovica šírky, polovica dĺžky]; od najširšieho miesta sa boky zbiehajú pod uhlom 45° */
const PR = [[4.02, 0.64, 3.95], [3.64, 1.16, 3.95], [2.98, 1.55, 3.95], [2.76, 1.55, 3.92], [1.93, 0.72, 3.08]], DNO = [1.4, 0.19, 2.54];
function tdgns() {
  const b = new Builder(), obe = (A, c, ci = c) => { b.quad(...A, c); b.quad(...A.slice().reverse(), ci); }, R = (P, c = TM, r = 0.02) => { for (let i = 1; i < P.length; i++) b.rod(P[i - 1], P[i], r, c, 7); }; os2(b, 3.0);
  for (let i = 1; i < PR.length; i++) { const [y1, x1, z1] = PR[i - 1], [y0, x0, z0] = PR[i]; for (const s of [-1, 1]) { const A = [[s * x0, y0, s * z0], [s * x0, y0, -s * z0], [s * x1, y1, -s * z1], [s * x1, y1, s * z1]], E = [[-s * x0, y0, s * z0], [s * x0, y0, s * z0], [s * x1, y1, s * z1], [-s * x1, y1, s * z1]]; b.quad(...A, i < 3 ? SV : COL); b.quad(...A.slice().reverse(), VN); b.quad(...E, COL); b.quad(...E.slice().reverse(), VN); } }
  for (const s of [-1, 1]) for (const i of [1, 2]) R([[s * PR[i][1], PR[i][0], -3.95], [s * PR[i][1], PR[i][0], 3.95]], COL, 0.016);
  { const [y, x, z] = PR[0]; R([[x, y, z], [x, y, -z], [-x, y, -z], [-x, y, z], [x, y, z]], COL, 0.04); } for (const z of [-1.95, 1.95]) R([[-1.5, 2.95, z], [1.5, 2.95, z]], VN, 0.03);
  // spodok násypky medzi výsypkami, sedlo uprostred a šikmé čelá k výsypkám
  for (const s of [-1, 1]) { const [y1, x1, z1] = PR[4], [y0, x0, z0] = DNO, P = (a, c, d, e) => { const A = [[s * x0, y0, a], [s * x0, y0, c], [s * x1, y1, e], [s * x1, y1, d]]; if (s > 0) A.reverse(); obe(A, COL, VN); }; P(-1.04, 1.04, -1.04, 1.04); for (const e of [-1, 1]) e > 0 ? P(z0, z0 + 0.02, z0, z1) : P(-z0 - 0.02, -z0, -z1, -z0);
    obe([[-0.72, 1.93, s * z1], [0.72, 1.93, s * z1], [x0, y0, s * z0], [-x0, y0, s * z0]], COL, VN); obe([[-1.3, 2.62, 0], [1.3, 2.62, 0], [0.2, 1.5, s * 1.04], [-0.2, 1.5, s * 1.04]], VN); }
  b.box(0, 1.36, 0, 0.4, 0.06, 5.1, TM);
  // bočné štíty: krajné s číslom, stredný s osemhranným otvorom, horný nosník, hriadeľ ovládania
  for (const s of [-1, 1]) { const H = (P, c = COL, x0 = 1.2, x1 = 1.265) => hranol(b, s * x0, s * x1, P, c);
    for (const e of [-1, 1]) { H([[e * 2.55, 1.2], [e * 3.55, 1.2], [e * 3.42, 2.44], [e * 2.55, 2.44]]); H([[e * 2.3, 2.44], [e * 2.56, 2.44], [e * 2.56, 2.18]]); H([[e * 1.03, 2.44], [e * 1.3, 2.44], [e * 1.03, 2.18]]); H([[e * 0.44, 1.2], [e * 1.04, 1.2], [e * 1.04, 2.44], [e * 0.44, 2.44]]); H([[e * 0.44, 2.06], [e * 0.45, 1.86], [e * 0.24, 2.06]]); H([[e * 0.44, 1.44], [e * 0.24, 1.44], [e * 0.45, 1.62]]);
      hranol(b, s * 0.72, s * 1.2, [[e * 2.5, 1.95], [e * 2.56, 1.95], [e * 2.56, 2.44], [e * 2.5, 2.44]], TM); b.tri([s * 0.2, 1.4, e * 1.06], [s * 1.2, 2.4, e * 1.06], [s * 1.2, 1.25, e * 1.06], TM); b.tri([s * 0.2, 1.4, e * 1.06], [s * 1.2, 1.25, e * 1.06], [s * 1.2, 2.4, e * 1.06], TM); b.tri([s * 0.2, 1.4, e * 2.52], [s * 1.2, 2.4, e * 2.52], [s * 1.2, 1.25, e * 2.52], TM); b.tri([s * 0.2, 1.4, e * 2.52], [s * 1.2, 1.25, e * 2.52], [s * 1.2, 2.4, e * 2.52], TM); }
    H([[-0.46, 2.05], [0.46, 2.05], [0.46, 2.44], [-0.46, 2.44]]); H([[-0.46, 1.2], [0.46, 1.2], [0.46, 1.45], [-0.46, 1.45]]); b.box(s * 1.22, 2.44, 0, 0.1, 0.05, 6.9, COL);
    b.rod([s * 1.36, 2.0, -3.5], [s * 1.36, 2.0, 2.9], 0.035, SV, 10); for (const z of [-2.55, -1.05, 1.05, 2.55]) b.rod([s * 1.36, 2.0, z - 0.05], [s * 1.36, 2.0, z + 0.05], 0.065, TM, 12).box(s * 1.3, 2.0, z, 0.12, 0.05, 0.05, TM);
    b.box(s * 1.275, 1.5, -2.72, 0.02, 0.3, 0.26, DK).box(s * 1.288, 1.5, -2.72, 0.006, 0.22, 0.13, BI);
    // sklzy výsypiek: biele plechy, z ktorých zrno padá vedľa koľaje
    for (const e of [-1, 1]) { const za = e * ZV - 0.41, zb = e * ZV + 0.41; obe([[s * 0.3, 1.33, za], [s * 0.3, 1.33, zb], [s * 1.08, 0.72, zb], [s * 1.08, 0.72, za]], PL, 0xaeb4b0); for (const z of [za, zb]) { const A = [[s * 0.3, 1.33, z], [s * 1.08, 0.72, z], [s * 1.12, 0.92, z]]; b.tri(...A, PL); b.tri(A[0], A[2], A[1], PL); } b.box(s * 0.9, 1.3, e * ZV, 0.5, 0.05, 1.3, TM); }
    // rám: pozdĺžnik s pásnicami a výstuhami, žltý kryt odbrzďovača s čiernymi pruhmi, háky
    b.box(s * 1.28, 1.08, 0, 0.05, 0.24, 2 * CEL, COL).box(s * 1.32, 1.2, 0, 0.13, 0.02, 2 * CEL, SV).box(s * 1.32, 0.965, 0, 0.13, 0.02, 2 * CEL, SV); for (let i = -5; i <= 5; i++) b.box(s * 1.33, 1.08, i * 0.8, 0.07, 0.22, 0.015, TM);
    for (const z of [-0.95, -0.35, 1.0, 1.6]) R([[s * 1.4, 1.14, z], [s * 1.44, 1.0, z], [s * 1.4, 0.8, z]], SV, 0.022); b.box(s * 1.4, 0.93, -2.95, 0.12, 0.22, 0.62, ZT); for (let i = 0; i < 4; i++) b.box(s * 1.463, 0.93, -3.18 + i * 0.16, 0.006, 0.2, 0.06, DK); b.box(s * 1.42, 0.78, -2.62, 0.06, 0.12, 0.1, ZT).rod([s * 1.42, 0.72, -2.72], [s * 1.42, 0.72, -2.52], 0.03, ZT, 7);
    b.rod([s * 1.38, 0.86, 0.42], [s * 1.38, 0.86, 0.6], 0.018, CV, 6).rod([s * 1.38, 0.86, 0.42], [s * 1.38, 0.72, 0.42], 0.022, CV, 6).box(s * 1.38, 0.9, 0.28, 0.05, 0.07, 0.12, ZT); }
  // hlavný nosník mimo výsypiek, vzduchojem, rozvádzač
  for (const e of [-1, 1]) b.box(0, 1.05, e * 3.4, 0.42, 0.28, 1.6, TM).box(0, 1.06, e * 2.62, 2.5, 0.22, 0.08, TM).box(0, 1.06, e * 0.98, 2.5, 0.22, 0.08, TM); b.box(0, 1.1, 0, 0.3, 0.2, 2.0, TM).rod([-0.62, 0.78, -0.6], [-0.62, 0.78, 0.7], 0.17, PO, 18).box(0.6, 0.8, -0.1, 0.34, 0.28, 0.4, PO);
  // čelá: plošina s pochôdznou plochou, zábradlie, stupačky, nárazníky, hák
  for (const e of [-1, 1]) { const z = e * CEL, Q = (x, y, d, w, h, t, c) => b.box(x, y, z + e * d, w, h, t, c); Q(0, 1.08, 0, 2.6, 0.34, 0.1, COL); b.box(0, 1.23, e * 3.78, 2.5, 0.03, 0.8, PO); for (let i = 1; i < 9; i++) b.box(-1.25 + i * 0.278, 1.25, e * 3.78, 0.02, 0.012, 0.76, OC);
    for (const s of [-1, 1]) { R([[s * 1.26, 0.9, z], [s * 1.26, 2.3, z], [s * 1.26, 2.36, z - e * 0.1], [s * 1.26, 2.36, z - e * 0.42], [s * 1.26, 1.22, z - e * 0.42]], SV, 0.022); if (e < 0 || s > 0) R([[s * 1.26, 2.3, z], [s * 0.72, 2.3, z], [s * 0.72, 1.22, z]], SV, 0.022);
      R([[s * 1.12, 1.24, e * 4.05], [s * 1.08, 2.5, e * 3.7]], COL, 0.05); b.rod([s * 0.875, 1.06, z], [s * 0.875, 1.06, e * (N - 0.09)], 0.11, COL, 14).box(s * 0.875, 1.06, e * (N - 0.03), 0.46, 0.34, 0.06, 0x3b4043).box(s * 0.875, 1.06, z + e * 0.07, 0.34, 0.32, 0.06, TM);
      for (const y of [0.48, 0.82]) b.box(s * 1.24, y, z - e * 0.2, 0.36, 0.03, 0.32, COL); for (const k of [-0.15, 0.15]) b.rod([s * 1.3, 0.48, z - e * 0.2 + k], [s * 1.3, 0.98, z - e * 0.2 + k], 0.018, COL, 5); }
    b.box(0, 1.03, z + e * 0.06, 0.34, 0.28, 0.06, PO).rod([0, 1.02, z], [0, 0.98, e * (N + 0.04)], 0.045, DK, 8).rod([0, 1.0, e * N], [0, 0.6, e * (N - 0.03)], 0.033, DK, 8); for (const x of [-0.4, 0.4]) b.rod([x, 1.0, z], [x * 0.95, 0.6, e * (N - 0.17)], 0.026, DK, 6); }
  // väčšia plošina (−z): rebrík k streche, červené koleso, páky výsypu; menšia (+z): úzky rebrík
  for (const x of [0.55, 0.95]) R([[x, 1.24, -4.1], [x, 3.7, -4.02], [x, 4.05, -4.0]], COL, 0.022); for (let i = 0; i < 9; i++) b.rod([0.55, 1.5 + i * 0.27, -4.09 + i * 0.008], [0.95, 1.5 + i * 0.27, -4.09 + i * 0.008], 0.014, COL, 6); b.box(0.75, 3.12, -4.12, 0.6, 0.03, 0.3, PO);
  { const z = -4.0, P = (i) => [-0.35 + Math.cos(i / 20 * 6.2832) * 0.32, 2.3 + Math.sin(i / 20 * 6.2832) * 0.32, z]; for (let i = 0; i < 20; i++) b.rod(P(i), P(i + 1), 0.018, CV, 6); for (const i of [3, 10, 17]) b.rod([-0.35, 2.3, z], P(i), 0.016, COL, 6); b.rod([-0.35, 2.3, z + 0.3], [-0.35, 2.3, z - 0.03], 0.05, TM, 10).box(-0.35, 1.75, z + 0.16, 0.08, 1.1, 0.08, COL); }
  for (const s of [-1, 1]) { for (const k of [0, 0.12]) R([[s * 1.2, 1.7, -3.72 - k], [s * 1.2, 2.5, -3.72 - k], [s * 1.3, 2.75, -3.72 - k], [s * 1.3, 3.05, -3.72 - k]], SV, 0.018); b.box(s * 1.2, 1.6, -3.78, 0.1, 0.5, 0.26, TM); }
  for (const x of [-0.18, 0.18]) R([[x, 1.24, 4.1], [x, 4.05, 4.0]], COL, 0.02); for (let i = 0; i < 9; i++) b.rod([-0.18, 1.5 + i * 0.27, 4.09 - i * 0.008], [0.18, 1.5 + i * 0.27, 4.09 - i * 0.008], 0.013, COL, 6);
  hromada((b.nk = new Builder()), 2.5, 7.5, 3.18, 0.4, 0xd0a951, nahoda(147)); b.nh = 1.25; b.uz = 0.42; b.dl = 7.5;
  // klapky výsypiek a strecha musia byť posledné: hra otáča klapky okolo horného závesu a strechu okolo pántu na ľavom boku
  b.kryty = { od: b.p.length / 3, typ: 'klapky', krok: 0.5, tok: 0.42, P: [] };
  for (const s of [-1, 1]) for (const e of [-1, 1]) { const n0 = b.p.length / 3, za = e > 0 ? 1.04 : -2.54, zb = za + 1.5, A = [[s * 0.72, 1.93, za], [s * 0.72, 1.93, zb], [s * 0.19, 1.4, zb], [s * 0.19, 1.4, za]]; if (s < 0) A.reverse(); b.quad(...A, SV); b.quad(...A.slice().reverse(), VN); b.box(s * 0.62, 1.78, za + 0.75, 0.05, 0.05, 1.44, COL).box(s * 0.36, 1.52, za + 0.75, 0.05, 0.05, 1.44, COL); b.kryty.P.push({ n: b.p.length / 3 - n0, s, z: za + 0.75, X: s * 0.72, Y: 1.93 }); }
  { const n0 = b.p.length / 3, X = 0.67, Z = 3.99, m = 8, A = (i) => { const u = -1 + 2 * i / m; return [u * X, 4.05 + 0.13 * (1 - u * u)]; }; for (let i = 0; i < m; i++) { const p = A(i), q = A(i + 1); b.quad([...p, -Z], [...p, Z], [...q, Z], [...q, -Z], SV); b.quad([...q, -Z], [...q, Z], [...p, Z], [...p, -Z], VN); for (const e of [-1, 1]) { const T = [[0, 4.03, e * Z], [...p, e * Z], [...q, e * Z]]; b.tri(...(e > 0 ? [T[0], T[2], T[1]] : T), COL); b.tri(...(e > 0 ? T : [T[0], T[2], T[1]]), VN); } for (const z of [-2.6, -1.3, 0, 1.3, 2.6]) b.rod([...p, z], [...q, z], 0.018, COL, 5); }
    b.box(X, 4.0, 0, 0.03, 0.12, 2 * Z, SV); for (const z of [-3, -1, 1, 3]) b.rod([-X, 4.04, z - 0.09], [-X, 4.04, z + 0.09], 0.035, TM, 8).box(X + 0.03, 3.98, z, 0.05, 0.14, 0.08, TM); b.kryty.P.push({ n: b.p.length / 3 - n0, s: 0, z: 0, X: -X, Y: 4.04, str: 3.4 }); }
  return b;
}
export const TDS = { ...V('TDS', 'Výsypný vozeň na obilie', 'Tdgns', 9.64, 3.0, 40000, tdgns), naprava: true, texty: [['21 RIV', 0.12, 2.32, -3.0], ['56 SK', 0.12, 2.17, -3.0], ['0147 128-1', 0.12, 1.88, -3.02], ['Tdgns', 0.12, 1.73, -3.05], ['14,5 t', 0.09, 2.32, 0.72], ['38 m³', 0.09, 2.2, 0.72], ['ZRNO', 0.14, 2.28, 3.0]].map(([t, h, y, z]) => [t, h, y, z, '#f2f4f4', 1.272]) };
