// Výsypné vozne Falls (starší, na uhlie) a Falns (novší, na štrk a vápenec). Rozmery sú odmerané z verejného katalógu dopravcu.
// Podlaha má tvar strechy, náklad sa po otvorení bočných klapiek vysype vlastnou váhou na obe strany.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { hromada, V } from './nakladne.js';
import { nahoda } from './ludia.js';
import { y25 } from './sggmrss.js';

const DK = 0x24282a, PO = 0x33383b, ZT = 0xe2b51c, BI = 0xe9ebe8, CV = 0xb8241c, OC = 0x8d9394, CEL = 6.13;
/* prof = steny násypky [výška, polovica šírky, z vpredu, z vzadu], klap = profil klapky [výška, x], K = kraje klapiek pozdĺž vozňa, hreb = hrebeň podlahy; plošina je na strane −z */
const FALLS = { col: 0x6e2a2e, tm: 0x4f1c20, vn: 0xa8a39c, prof: [[2.66, 1.42, -5.39, 5.94], [3.25, 1.54, -5.66, 6.22], [3.74, 1.27, -5.93, 6.49], [4.0, 0.95, -5.93, 6.49]], klap: [[2.55, 1.5], [1.22, 1.45], [0.85, 1.31]], K: [[-5.39, 0.03], [0.84, 5.94]], hreb: 2.6, krizik: 1, seed: 41 };
const FALNS = { col: 0x7f362b, tm: 0x57251d, vn: 0x7b2f25, prof: [[2.47, 1.46, -5.73, 6.07], [3.31, 1.56, -6.23, 6.57], [3.7, 1.36, -6.23, 6.57], [4.0, 0.985, -6.03, 6.34]], klap: [[2.35, 1.545], [1.2, 1.52], [0.86, 1.48]], K: [[-5.69, -0.2], [0.5, 5.96]], hreb: 2.36, seed: 57 };

function vysypny(T, uhlie) {
  const b = new Builder(), { col, tm, vn, prof, klap, K, hreb } = T, [zA, zB] = [K[0][0], K[1][1]], y0 = prof[0][0];
  const obe = (A, c, ci = c) => { b.quad(...A, c); b.quad(...A.slice().reverse(), ci); }, tri2 = (A, c) => { b.tri(...A, c); b.tri(A[0], A[2], A[1], c); };
  // násypka: osemuholníkové poschodia so skosenými rohmi
  const okruh = ([y, x, a, c], k = 0.22) => [[x, y, a + k], [x, y, c - k], [x - k, y, c], [k - x, y, c], [-x, y, c - k], [-x, y, a + k], [k - x, y, a], [x - k, y, a]];
  for (let i = 1; i < prof.length; i++) { const A = okruh(prof[i - 1]), B = okruh(prof[i]); for (let j = 0; j < 8; j++) { const n = (j + 1) % 8; b.quad(A[n], A[j], B[j], B[n], col); b.quad(A[j], A[n], B[n], B[j], vn); } }
  { const R = okruh(prof[prof.length - 1]); R.forEach((p, i) => b.rod(p, R[(i + 1) % 8], 0.028, col, 7)); }
  for (const s of [-1, 1]) for (let i = 1; i < 6; i++) { const z = zA + (zB - zA) * i / 6; for (let j = 1; j < prof.length; j++) b.rod([s * (prof[j - 1][1] + 0.004), prof[j - 1][0], z], [s * (prof[j][1] + 0.004), prof[j][0], z], 0.012, tm, 5); }
  // priečky v násypke
  for (const z of [zA + 2.8, (K[0][1] + K[1][0]) / 2, zB - 2.8]) { b.box(0, 3.02, z, 2 * prof[0][1] - 0.01, 0.34, 0.05, vn); }
  // pozdĺžny nosník nad klapkami so závesmi
  for (const s of [-1, 1]) { b.box(s * (klap[0][1] - 0.05), (y0 + klap[0][0]) / 2 + 0.02, (zA + zB) / 2, 0.14, y0 - klap[0][0] + 0.06, zB - zA + 0.1, col); for (const [a, c] of K) for (const u of [0.1, 0.5, 0.9]) b.box(s * (klap[0][1] + 0.03), klap[0][0] + 0.02, a + (c - a) * u, 0.05, 0.1, 0.22, tm); }
  // strechovitá podlaha, čelá pod násypkou a prostredný stĺp
  for (const s of [-1, 1]) { const A = [[0, hreb, zA], [0, hreb, zB], [s * 1.3, 0.86, zB], [s * 1.3, 0.86, zA]]; obe(A, vn, tm);
    for (const [z, e] of [[zA, -1], [zB, 1]]) { tri2([[0, hreb, z], [s * 1.3, 0.86, z], [s * klap[0][1], hreb, z]], col); tri2([[s * 1.3, 0.86, z], [s * klap[1][1], 0.92, z], [s * klap[0][1], hreb, z]], col); if (s > 0) b.box(0, (hreb + y0) / 2, z + e * 0.02, 2 * prof[0][1], y0 - hreb + 0.12, 0.08, col); b.box(s * (klap[0][1] - 0.07), 1.72, z + e * 0.05, 0.16, 1.7, 0.1, col); b.rod([0, hreb, z + e * 0.02], [s * 1.28, 0.95, z + e * 0.02], 0.045, col, 6); }
    const [g0, g1] = [K[0][1], K[1][0]], m = (g0 + g1) / 2, w = g1 - g0, x = klap[0][1] - 0.06; b.box(s * x, 1.7, m, 0.06, 1.66, w - 0.02, col).box(s * (x + 0.02), 0.95, m, 0.12, 0.2, w + 0.1, tm); for (const k of [-1, 1]) b.box(s * (x + 0.05), 1.7, m + k * (w / 2 - 0.05), 0.07, 1.6, 0.06, tm).box(s * (x + 0.09), 1.05, m + k * (w / 2 - 0.1), 0.1, 0.24, 0.12, DK).rod([s * (x + 0.04), 0.92, m + k * 0.2], [s * (x + 0.04), 0.66, m + k * 0.26], 0.03, k > 0 ? ZT : DK, 6);
    if (T.krizik) for (const k of [-1, 1]) b.rod([s * (x + 0.03), 1.1, m - k * 0.3], [s * (x + 0.03), 2.35, m + k * 0.3], 0.02, tm, 5); }
  obe([[-1.3, 0.87, K[0][1]], [1.3, 0.87, K[0][1]], [0, hreb, K[0][1]], [0, hreb, K[0][1]]], tm); obe([[-1.3, 0.87, K[1][0]], [1.3, 0.87, K[1][0]], [0, hreb, K[1][0]], [0, hreb, K[1][0]]], tm);
  // rám, vzduchojemy a tyče ovládania
  b.box(0, 1.0, 0, 0.46, 0.3, 2 * CEL, DK).rod([-0.42, 0.72, -0.9], [-0.42, 0.72, 0.8], 0.17, PO, 16).rod([0.44, 0.74, -0.5], [0.44, 0.74, 0.9], 0.14, PO, 16).box(0.05, 0.66, 1.3, 0.3, 0.22, 0.3, PO); for (const s of [-1, 1]) b.rod([s * 1.18, 0.8, zA], [s * 1.18, 0.8, zB], 0.025, PO, 6);
  for (const e of [-1, 1]) { const z = e * CEL, zk = e < 0 ? zA : zB; b.box(0, 1.03, z, 2.62, 0.34, 0.1, col); for (const s of [-1, 1]) { b.box(s * 0.9, 1.0, (z + zk) / 2, 0.16, 0.24, Math.abs(z - zk) + 0.09, tm); b.rod([s * 0.875, 1.06, z], [s * 0.875, 1.06, e * 6.66], 0.1, DK, 14).box(s * 0.875, 1.06, e * 6.72, 0.46, 0.34, 0.06, 0x3b4043).box(s * 0.875, 1.06, z + e * 0.05, 0.32, 0.3, 0.06, DK); b.box(s * 1.28, 0.5, z - e * 0.1, 0.36, 0.03, 0.34, DK); for (const k of [-0.15, 0.15]) b.rod([s * 1.28, 0.5, z - e * 0.1 + k], [s * 1.24, 0.95, z - e * 0.1 + k], 0.018, DK, 5); }
    b.box(0, 1.03, z + e * 0.04, 0.34, 0.3, 0.06, PO).rod([0, 1.02, z], [0, 0.98, e * 6.8], 0.045, DK, 8).rod([0, 1.02, e * 6.75], [0, 0.6, e * 6.72], 0.033, DK, 8).rod([0.4, 1.0, z], [0.38, 0.6, e * 6.58], 0.026, DK, 6).rod([-0.4, 1.0, z], [-0.38, 0.6, e * 6.58], 0.026, DK, 6);
    // pákový prevod klapiek pred čelom
    const zp = zk + e * 0.12; b.rod([0, 1.5, zk], [0, 1.5, zp + e * 0.08], 0.2, DK, 18).rod([0, 1.78, zp], [-1.1, 1.25, zp], 0.045, tm, 7).rod([0, 1.22, zp], [1.1, 1.25, zp], 0.045, tm, 7).rod([-0.35, 1.36, zp], [0.35, 1.64, zp], 0.05, PO, 7); for (const s of [-1, 1]) b.rod([s * 1.12, 1.25, zp - e * 0.1], [s * 1.12, 1.25, zp + e * 0.05], 0.07, DK, 10); }
  // plošina s ručnou brzdou, zábradlím, ovládaním klapiek a rebríkom
  { const z = -CEL, R = (P, c = tm, r = 0.02) => { for (let i = 1; i < P.length; i++) b.rod(P[i - 1], P[i], r, c, 7); }; b.box(0, 1.24, (z + zA) / 2, 2.7, 0.04, Math.abs(z - zA) + 0.08, PO); for (let i = 1; i < 9; i++) b.box(-1.35 + i * 0.3, 1.265, (z + zA) / 2, 0.02, 0.012, Math.abs(z - zA) + 0.06, OC);
    for (const s of [-1, 1]) R([[s * 1.3, 1.24, z + 0.02], [s * 1.3, 2.25, z + 0.02], [s * 0.72, 2.25, z + 0.02], [s * 0.72, 1.24, z + 0.02]], BI); R([[-0.72, 1.8, z + 0.02], [-1.3, 1.8, z + 0.02]], BI); R([[1.3, 1.8, z + 0.02], [0.72, 1.8, z + 0.02]], BI);
    const zh = Math.min(...prof.map((q) => q[2])) - 0.09, yh = 3.86; for (const x of [0.36, 0.74]) R([[x, 1.24, z + 0.05], [x, 3.1, zh], [x, yh, zh]], tm, 0.022); for (let i = 0; i < 9; i++) { const y = 1.5 + i * 0.28, u = Math.min(1, (y - 1.24) / 1.86), za = z + 0.05 + (zh - z - 0.05) * u; b.rod([0.36, y, za], [0.74, y, za], 0.014, tm, 6); }
    b.rod([-0.45, 1.26, z + 0.3], [-0.45, 2.1, z + 0.3], 0.028, OC, 8); { const C = (i) => [-0.45 + Math.cos(i / 14 * 6.2832) * 0.2, 2.1, z + 0.3 + Math.sin(i / 14 * 6.2832) * 0.2]; for (let i = 0; i < 14; i++) b.rod(C(i), C(i + 1), 0.015, CV, 6); b.rod(C(0), C(7), 0.012, CV, 5); }
    for (const x of [-0.95, 1.0]) b.box(x, 1.72, z + 0.28, 0.16, 0.24, 0.14, PO).rod([x, 1.84, z + 0.28], [x, 2.1, z + 0.22], 0.02, CV, 7); }
  for (const s of [-1, 1]) { const z = zB + 0.12, x = s * (klap[0][1] - 0.12); for (const [p, q] of [[[x, 1.3, z], [x, 1.3, z + 0.12]], [[x, 1.3, z + 0.12], [x, 2.2, z + 0.12]], [[x, 2.2, z + 0.12], [x, 2.2, z]]]) b.rod(p, q, 0.018, BI, 6); }
  // náklad
  { const n = (b.nk = new Builder()), m = prof[0], l = m[3] - m[2] - 0.3, zc = (m[2] + m[3]) / 2; hromada(n, 2.46, l - 0.3, 3.62, 0.42, uhlie ? 0x1c1c1e : 0x9a958c, nahoda(T.seed)); for (let i = 2; i < n.p.length; i += 3) n.p[i] += zc; b.nh = 1.5; }
  // bočné klapky musia byť posledné, hra nimi otáča okolo horného závesu
  b.kryty = { od: b.p.length / 3, typ: 'klapky', krok: 0.4, P: [] };
  for (const s of [-1, 1]) for (const [a, c] of K) { const n0 = b.p.length / 3, z0 = a + 0.02, z1 = c - 0.02; for (let i = 1; i < klap.length; i++) { const [ya, xa] = klap[i - 1], [yb, xb] = klap[i], A = [[s * xb, yb, z1], [s * xb, yb, z0], [s * xa, ya, z0], [s * xa, ya, z1]]; if (s < 0) A.reverse(); b.quad(...A, i > 1 ? tm : col); b.quad(...A.slice().reverse().map(([x, y, z]) => [x - s * 0.03, y, z]), vn); }
    const [ye, xe] = klap[klap.length - 1]; b.box(s * (xe - 0.015), ye, (z0 + z1) / 2, 0.05, 0.03, z1 - z0, tm); for (const z of [z0 + 0.02, z1 - 0.02]) { b.rod([s * (klap[0][1] - 0.01), klap[0][0], z], [s * (klap[1][1] - 0.01), klap[1][0], z], 0.022, tm, 5).rod([s * (klap[1][1] - 0.01), klap[1][0], z], [s * (xe - 0.01), ye, z], 0.022, tm, 5).box(s * (klap[1][1] + 0.01), 1.36, z, 0.05, 0.2, 0.06, DK); }
    if (a < 0) b.box(s * (klap[1][1] + 0.022), 1.44, a + 1.35, 0.02, 0.26, 0.36, tm).box(s * (klap[1][1] + 0.034), 1.44, a + 1.35, 0.008, 0.2, 0.28, 0x3c1a1a);
    b.kryty.P.push({ n: b.p.length / 3 - n0, s, z: (a + c) / 2, X: s * klap[0][1], Y: klap[0][0] }); }
  return b;
}
const NAP = (T, cislo, rad, vaha) => { const x = (y) => T.klap[1][1] + (T.klap[0][1] - T.klap[1][1]) * (y - T.klap[1][0]) / (T.klap[0][0] - T.klap[1][0]) + 0.02, a = T.K[0][0] + 1.0, m = (T.K[0][1] + T.K[1][0]) / 2; return [[cislo[0], 0.13, 2.14, a], [cislo[1], 0.13, 1.96, a], [rad, 0.13, 1.78, a], ['13,50 m', 0.09, 2.1, a + 1.7], [vaha, 0.09, 1.96, a + 1.7], ['Zákaz zdržiavať sa pri klapkách', 0.07, 2.0, T.K[1][0] + 2.3], ['počas vyprázdňovania', 0.07, 1.9, T.K[1][0] + 2.3]].map(([t, h, y, z]) => [t, h, y, z, '#f2f4f4', x(y)]).concat([[cislo[1], 0.06, 1.95, m, '#f2f4f4', T.klap[0][1] - 0.01]]); };
export const VYSYPNE = {
  FAL: { ...V('FAL', 'Výsypný vozeň s uhlím', 'Falls', 13.5, 3.6, 71800, () => vysypny(FALLS, true)), podv: () => y25(0.35), texty: NAP(FALLS, ['82 56', '6675 720-8'], 'Falls', '26,8 t   75 m³') },
  FAN: { ...V('FAN', 'Výsypný vozeň so štrkom', 'Falns', 13.5, 4.105, 82000, () => vysypny(FALNS, false)), podv: () => y25(0.125), texty: NAP(FALNS, ['31 56', '6633 014-9'], 'Falns', '26,5 t   83 m³') },
};
