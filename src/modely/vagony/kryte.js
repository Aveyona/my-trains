// Kryté vozne Gags (skupina 51, Vagónka Poprad 1987 až 1990), Taes (skupina 10, Vagónka Česká Lípa 1965 až 1973, odsuvná strecha) a dvojnápravový Gbqs (skupina 12, Vagónka Česká Lípa 1986 až 1987).
// Rozmery: Gags a Taes 16,52 m cez nárazníky, skriňa 15,28 m; Gbqs 14,02 m, skriňa 12,78 m, rázvor 8 m. Vlastné modely podľa rozmerov a fotografií skutočných vozňov.
import { ram, skrina2, palety, V } from './nakladne.js';
import { hranol } from './laaers.js';
import { podvozok26 } from './faccs.js';
import { y25 } from './sggmrss.js';

const DK = 0x24282a, OC = 0x8d9394, ZT = 0xd9b21f, X = 1.39, Y0 = 1.18, tm = (c, k) => [16, 8, 0].reduce((a, s) => a | Math.min(255, Math.round(((c >> s) & 255) * k)) << s, 0);
/** vedenie dvojkolesia s listovou pružnicou pre dvojnápravové vozne */
export function os2(b, z) { for (const e of [-1, 1]) for (const s of [-1, 1]) { const q = e * z; b.box(s * 1.0, 0.5, q, 0.2, 0.26, 0.3, 0x2d3234).rod([s * 1.1, 0.5, q], [s * 1.14, 0.5, q], 0.1, 0x8a8f91, 12); for (const k of [-1, 1]) b.box(s * 1.0, 0.74, q + k * 0.24, 0.05, 0.62, 0.12, DK).box(s * 1.02, 0.98, q + k * 0.62, 0.1, 0.1, 0.1, DK); for (let i = 0; i < 5; i++) b.box(s * 1.02, 0.7 + i * 0.026, q, 0.1, 0.022, 0.62 + i * 0.16, i % 2 ? 0x55595b : 0x3b4043); } }
/** jedno pole bočnice medzi stĺpikmi za a zb: k = klapka s krížom, v = žalúzia a pod ňou klapka, d = vzpera klesajúca k dverám, p = hladké pole */
function pole(b, s, za, zb, t, Y1, C) {
  const x = s * (X + 0.012), z = (za + zb) / 2, w = Math.abs(zb - za) - 0.16, T = tm(C, 0.86), kl = (y) => { b.box(x, y, z, 0.03, 0.52, w, C).box(x + s * 0.02, y, z, 0.012, 0.44, w - 0.08, T); const h = 0.2, l = w / 2 - 0.08; for (const q of [-1, 1]) b.rod([x + s * 0.03, y - h, z - q * l], [x + s * 0.03, y + h, z + q * l], 0.012, C, 5); };
  const tyc = (y) => { const P = [[y, z - w * 0.36], [y - 0.28, z], [y, z + w * 0.36]]; for (let i = 1; i < 3; i++) b.rod([x + s * 0.02, P[i - 1][0], P[i - 1][1]], [x + s * 0.02, P[i][0], P[i][1]], 0.011, T, 5); b.rod([x + s * 0.02, y - 0.28, z], [x + s * 0.02, 1.45, z], 0.011, T, 5).box(x + s * 0.02, 1.95, z, 0.03, 0.05, 0.1, T); };
  if (t === 'k') { kl(Y1 - 0.36); tyc(Y1 - 0.66); } else if (t === 'v') { b.box(x, Y1 - 0.36, z, 0.02, 0.52, w, 0x2a1d1a); for (let i = 0; i < 9; i++) for (const q of [-1, 1]) b.box(x + s * 0.02, Y1 - 0.59 + i * 0.058, z + q * w / 4, 0.02, 0.034, w / 2 - 0.05, T); kl(Y1 - 0.93); tyc(Y1 - 1.22); }
  else if (t === 'd') { const A = [za + Math.sign(zb - za) * 0.09, Y1 - 0.1], D = [zb - Math.sign(zb - za) * 0.09, 1.22], d = 0.055; hranol(b, s * (X + 0.005), s * (X + 0.085), [[A[0] - d, A[1]], [A[0] + d, A[1]], [D[0] + d, D[1]], [D[0] - d, D[1]]], C); }
}
/** L = dĺžka cez nárazníky, K = polovica skrine, W = polovica šírky dverí, S = stĺpiky od čela k dverám, T = polia vľavo, T2 = polia vpravo, stre = tvar strechy, dv = počet krídel */
function kryty({ L, K, W, S, T, T2 = T, C, SC, stre, dv, Y1 = 3.62, vr, napr, zlte }) {
  const b = ram(L, tm(C, 0.8)), l = 2 * K, T8 = tm(C, 0.86); skrina2(b, l, Y0, Y1, X, C, W - 0.06, Y1 - 0.12); if (napr) os2(b, napr);
  { const Z = []; for (let z = K - 0.75; z > 0.6; z -= 1.25) Z.push(z, -z); palety(b, Z, Y0 + 0.04); }
  // strecha: oblúk alebo lomená odsuvná s rebrami; pod ňou čelný štít
  const P = stre === 'rolo' ? [[1.46, Y1], [1.42, Y1 + 0.12], [0.72, Y1 + 0.56], [-0.72, Y1 + 0.56], [-1.42, Y1 + 0.12], [-1.46, Y1]] : Array.from({ length: 13 }, (_, i) => { const a = Math.PI * i / 12; return [1.46 * Math.cos(a), Y1 + vr * Math.sin(a)]; });
  for (let i = 1; i < P.length; i++) { const p = P[i - 1], q = P[i], kz = K + 0.05; b.quad([...p, kz], [...p, -kz], [...q, -kz], [...q, kz], SC); for (const e of [-1, 1]) { const z = e * K, A = [[0, Y1, z], [...p, z], [...q, z]]; b.tri(...(e > 0 ? A : [A[0], A[2], A[1]]), C); b.rod([...p, e * (K + 0.03)], [...q, e * (K + 0.03)], 0.035, T8, 6); } const n = stre === 'rolo' ? 22 : 11; for (let k = 1; k < n; k++) { const z = -K + l * k / n; b.rod([p[0], p[1] + 0.006, z], [q[0], q[1] + 0.006, z], stre === 'rolo' ? 0.022 : 0.014, tm(SC, 0.88), 5); } }
  if (stre === 'rolo') for (const s of [-1, 1]) b.rod([s * 1.47, Y1 + 0.06, -K], [s * 1.47, Y1 + 0.06, K], 0.03, tm(SC, 0.7), 7); if (stre === 'poklopy') for (const z of [5.0, 0, -5.0]) b.rod([0, Y1 + vr - 0.03, z], [0, Y1 + vr + 0.1, z], 0.34, C, 22).rod([0, Y1 + vr + 0.1, z], [0, Y1 + vr + 0.13, z], 0.37, T8, 22).box(0.6, Y1 + vr + 0.02, z, 0.34, 0.03, 1.6, OC);
  // boky
  for (const s of [-1, 1]) { const B = (x, y, z, w, h, q, c) => b.box(s * (X + x), y, z, w, h, q, c); B(0.02, Y1 - 0.02, 0, 0.1, 0.1, l, C); B(0.02, 1.2, 0, 0.06, 0.12, l, C); B(-0.03, 1.04, 0, 0.05, 0.16, l, T8);
    for (const e of [-1, 1]) { const Q = (s * e > 0 ? T2 : T), Zs = S.map((q) => e * (K - q)); for (const z of Zs) B(0.04, 2.38, z, 0.09, 2.44, 0.1, tm(C, 1.1)); for (let i = 1; i < Zs.length; i++) pole(b, s, Zs[i - 1], Zs[i], Q[i - 1], Y1, C);
      if (zlte) B(0.03, 1.06, e * (K - 2.2), 0.09, 0.12, 0.16, ZT); b.box(s * 1.42, 0.86, e * (K - 1.2), 0.06, 0.2, 0.12, C); const x = s * 1.44, z = e * (K - 0.42); if (s * e < 0) for (const [a, c] of [[[x, 1.0, z - 0.2], [x, 0.58, z - 0.2]], [[x, 0.58, z - 0.2], [x, 0.58, z + 0.2]], [[x, 0.58, z + 0.2], [x, 1.0, z + 0.2]]]) b.rod(a, c, 0.018, C, 6); }
    const vod = Math.min(2 * W * 2 + 0.2, l - 0.6); B(0.11, Y1 - 0.1, 0, 0.16, 0.09, vod, C); B(0.19, Y1 - 0.15, 0, 0.02, 0.16, vod, SC === C ? T8 : SC); B(0.1, 1.15, 0, 0.14, 0.05, vod, T8);
    { const z = -s * (K - 1.1), x = s * 1.46, P2 = (i) => [x, 0.84 + Math.sin(i / 16 * 6.2832) * 0.2, z + Math.cos(i / 16 * 6.2832) * 0.2]; for (let i = 0; i < 16; i++) b.rod(P2(i), P2(i + 1), 0.016, napr ? 0xc4502a : C, 6); for (const i of [2, 7, 13]) b.rod([x, 0.84, z], P2(i), 0.012, napr ? 0xc4502a : C, 5); b.rod([s * 1.28, 0.84, z], [x, 0.84, z], 0.02, DK, 6); } } // koleso ručnej brzdy
  // čelá
  for (const e of [-1, 1]) { const Q = (x, y, d, w, h, t, c) => b.box(x, y, e * (K + d), w, h, t, c); for (const x of [-0.5, 0.5]) Q(x, 2.38, 0.06, 0.12, 2.42, 0.12, C); for (const x of [-X + 0.04, X - 0.04]) Q(x, 2.38, 0.02, 0.1, 2.44, 0.06, C); if (napr) Q(0, 2.38, 0.04, 0.08, 2.4, 0.07, C); else { Q(0, 2.62, 0.02, 0.4, 0.56, 0.02, 0x2b2f38); Q(0, 2.06, 0.05, 0.86, 0.05, 0.1, T8); } Q(0, Y1 - 0.02, 0.03, 2 * X, 0.1, 0.08, C);
    { const x = -e * 1.2, z = e * (K + 0.12); b.rod([x, 1.35, z], [x, 2.5, z], 0.016, C, 6); for (const y of [1.35, 2.5]) b.rod([x, y, z], [x, y, e * K], 0.016, C, 6); } }
  // dvere musia byť posledné, aby ich hra vedela posúvať
  b.kryty = { od: b.p.length / 3, typ: 'dvere', krok: dv === 2 ? W : 2 * W + 0.04, P: [] };
  for (const s of [-1, 1]) for (const k of dv === 2 ? [-1, 1] : [1]) { const n0 = b.p.length / 3, w = dv === 2 ? W : 2 * W, z = dv === 2 ? k * W / 2 : 0, x = s * (X + 0.09), h = Y1 - 0.2 - 1.2, y = 1.2 + h / 2; b.box(x, y, z, 0.05, h, w - 0.028, T8); for (const q of [-1, 1]) b.box(x + s * 0.03, y, z + q * (w / 2 - 0.05), 0.03, h, 0.08, C).box(x + s * 0.03, y + q * (h / 2 - 0.05), z, 0.03, 0.09, w - 0.02, C); for (let i = 1; i < 4; i++) b.box(x + s * 0.035, y, z + w * (i / 4 - 0.5), 0.04, h - 0.1, 0.06, C); const zk = z - (dv === 2 ? k : 1) * (w / 2 - 0.16); b.box(x + s * 0.05, 1.7, zk, 0.03, 0.05, 0.3, T8).rod([x + s * 0.09, 1.95, zk], [x + s * 0.09, 2.3, zk], 0.014, OC, 6); b.kryty.P.push({ n: b.p.length / 3 - n0, s, k: dv === 2 ? k : 1 }); }
  return b;
}
const HN = 0x84403a, ZE = 0x358075, TX = (R, z, f = '#f2f4f4') => R.map(([t, h, y]) => [t, h, y, z, f, X + 0.035]);
export const KRYTE = {
  GAG: { ...V('GAG', 'Krytý vozeň Gags', 'Gags', 16.52, 5.74, 80000, () => kryty({ L: 16.52, K: 7.64, W: 1.96, S: [0.11, 1.5, 2.84, 4.21, 5.66], T: ['k', 'v', 'd', 'd'], C: HN, SC: tm(HN, 0.9), stre: 'poklopy', vr: 0.5, dv: 2, zlte: 1 })), podv: y25, texty: TX([['31 RIV', 0.13, 1.83], ['56 SK', 0.13, 1.66], ['Gags', 0.13, 1.49]], -5.47) },
  TAE: { ...V('TAE', 'Krytý vozeň Taes s odsuvnou strechou', 'Taes', 16.52, 5.25, 70000, () => kryty({ L: 16.52, K: 7.64, W: 1.96, S: [0.11, 1.5, 2.84, 4.21, 5.66], T: ['k', 'v', 'd', 'd'], C: 0x94443f, SC: 0xb3a67c, stre: 'rolo', dv: 2, zlte: 1 })), podv: podvozok26, texty: TX([['81 RIV', 0.13, 1.83], ['56 SK', 0.13, 1.66], ['Taes', 0.13, 1.49]], -5.47) },
  GBQ: { ...V('GBQ', 'Dvojnápravový krytý vozeň Gbqs', 'Gbqs', 14.02, 4.0, 40000, () => kryty({ L: 14.02, K: 6.39, W: 1.3, S: [0.08, 1.38, 2.66, 3.9, 5.06], T: ['k', 'd', 'p', 'k'], C: ZE, SC: 0xd8cfae, vr: 0.45, dv: 1, Y1: 3.58, napr: 4.0 })), naprava: true, texty: TX([['42 RIV', 0.12, 1.95], ['56 SK', 0.12, 1.79], ['1542 232-5', 0.12, 1.63], ['Gbqs', 0.12, 1.47]], -5.65, '#f3efdf') },
};
