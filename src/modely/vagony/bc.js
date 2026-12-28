// Ležadlový vozeň Bc ZSSK (rad 51 56 59-41, Waggonbau Bautzen 1975 až 1984): 24,5 m, 41 t, deväť oddielov po 6 ležadiel a oddiel sprievodcu, 140 km/h.
// Vľavo oddiely s tromi ležadlami nad sebou na oboch stranách, medzi nimi rebrík pri okne; vpravo chodbička s dreveným obložením.
import { skrina, vnutro, svetla, okna, okno, F, HW, OC, ROZT } from './spolocne.js';
import { nahoda } from './ludia.js';

export const X = 0.6, CER = 0xb91a20, PASB = [[0.96, 1.1, 0x8d9294], [1.1, 1.92, 0xe8e5da], [1.92, 3.34, CER]], LAT = 0x1f4fa8, MOD = 0x5a94cf, CI = 0x17191b;
const DR = 0xa8652e, DR2 = 0x7e4820, RAM = 0x6d675c, BI = 0xf4f3ee, W = okna(0, 9, 1.24).map((o) => [...o, 0.44]), P = [...W, ...[-1, 1].map((e) => [e * 9.95 - 0.36, e * 9.95 + 0.36, 2.06, 2.98, 0.4])], ZAD = [[0.5, 1.34], [0.5, 1.34]];

/** stena oddielu do chodbičky so sklom a odsunutými dverami; d = farba panelov, r = farba rámov */
export function stenaCh(b, z, d, r, pol = 0.93) { // pol = polovica dĺžky oddielu
  const w = pol - 0.34; for (const e of [-1, 1]) { const q = z + e * (0.34 + w / 2); b.box(X, F + 0.44, q, 0.045, 0.88, w, d).box(X, 3.31, q, 0.045, 0.3, w, d); for (const k of [0.02 - w / 2, w / 2 - 0.02]) b.box(X, 2.65, q + k, 0.05, 1.04, 0.045, r); for (const y of [F + 0.9, 3.15]) b.box(X, y, q, 0.05, 0.04, w, r); }
  b.box(X, 3.31, z, 0.045, 0.3, 0.68, d).box(X, F + 0.006, z, 0.1, 0.012, 0.66, OC); { const c = z + 0.64, x = X + 0.045; b.box(x, F + 0.42, c, 0.026, 0.8, 0.55, r).box(x + 0.015, F + 0.42, c, 0.004, 0.66, 0.42, d).box(x, 3.12, c, 0.026, 0.08, 0.55, r); for (const k of [-0.25, 0.25]) b.box(x, 2.6, c + k, 0.026, 1.0, 0.05, r); b.rod([x + 0.045, F + 0.95, c - 0.25], [x + 0.045, F + 1.2, c - 0.25], 0.012, OC, 7); }
}
/** bodky na látke: rovina f(u, v), rozsah u0 až u1 a v0 až v1, n bodiek */
export function bodky(b, f, u0, u1, v0, v1, n, r, ot, c1 = 0x8fc0f4, c2 = 0xe59a62) { for (let i = 0; i < n; i++) { const a = u0 + (u1 - u0) * ((i * 0.381 + r() * 0.12) % 1), v = v0 + (v1 - v0) * r(), p = [[a, v], [a + 0.03, v + 0.006], [a + 0.022, v + 0.026], [a - 0.004, v + 0.02]].map(([q, k]) => f(q, k)); b.quad(...(ot ? p.reverse() : p), i % 3 ? c1 : c2); } }
function lezadlo(b, y, z, d, k, r, lezia) {
  b.box(-0.37, y, z, 1.88, 0.1, 0.6, LAT).box(-0.37, y - 0.055, z, 1.88, 0.012, 0.6, RAM).box(-0.3, y + 0.062, z, 1.7, 0.025, 0.56, BI).box(-1.12, y + 0.12, z, 0.32, 0.09, 0.44, 0xffffff); bodky(b, (u, v) => [u, y + v, z + d * 0.302], -1.28, 0.52, -0.04, 0.02, 9, r, d < 0);
  if (k) { b.rod([-0.62, y + 0.27, z + d * 0.29], [0.0, y + 0.27, z + d * 0.29], 0.013, OC, 7); for (const x of [-0.62, 0.0]) b.rod([x, y + 0.02, z + d * 0.29], [x, y + 0.27, z + d * 0.29], 0.013, OC, 7); for (const x of [-1.2, 0.46]) b.rod([x, y, z + d * 0.27], [x, y + 0.5, z - d * 0.27], 0.007, CI, 5); } lezia.push([-0.37, y + 0.1, z]);
}
/** oddiel sprievodcu: sedadlo, stolík pri okne, skriňa s posteľnou bielizňou, opreté rebríky */
function sluzba(b, z) { b.box(-0.6, F + 0.42, z - 0.6, 1.4, 0.14, 0.56, LAT).box(-0.6, F + 0.8, z - 0.84, 1.4, 0.62, 0.1, LAT).box(-0.6, F + 0.18, z - 0.62, 1.36, 0.34, 0.5, RAM).box(-1.14, F + 0.74, z + 0.1, 0.38, 0.03, 0.7, 0xd9b48a).box(-0.72, F + 1.0, z + 0.72, 1.2, 1.96, 0.36, 0xd8d0b8).box(-0.72, F + 1.0, z + 0.535, 0.012, 1.9, 0.01, RAM); for (let i = 0; i < 4; i++) b.box(-1.0, 3.0 - i * 0.07, z - 0.72, 0.6, 0.06, 0.34, i % 2 ? 0xffffff : 0xdfe6ee); for (const o of [0, 0.09]) { for (const x of [0.12, 0.44]) b.rod([x, F, z + 0.4 - o], [x, F + 1.7, z + 0.52 - o], 0.013, 0xc9cdce, 6); for (let k = 0; k < 5; k++) b.box(0.28, F + 0.28 + k * 0.3, z + 0.42 - o + k * 0.021, 0.32, 0.025, 0.05, CI); } }

export const bc = {
  id: 'LE', nazov: 'Ležadlový vozeň Bc', napis: ['', ''], obsad: 0, lozka: 0.6, zad: ZAD, roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 41000, bv: 63 },
  texty: [['SK-ZSSK  Bc  51 56 59-41 197-6', 0.085, 1.02, 1.6, '#23282b', HW + 0.006], ['140 km/h', 0.07, 1.02, -4.4, '#23282b', HW + 0.006], ...[-1, 1].map((e) => ['2', 0.28, 2.78, e * 9.29, '#f1f1ec', HW + 0.006])],
  exterier: () => skrina({ L: W, P, pas: PASB, celo: CER, dvereF: CER, linka: false, cire: [[1, -1], [1, 1]] }), svetla: () => svetla([-0.4, 0.97]),
  interier() {
    const r = nahoda(5941), S = [], lezia = [], b = vnutro({ L: W, P, zad: ZAD, koberec: 0, podlaha: 0x4a3a34, zaves: 0x7390a8, steny: 0xb87838, spodok: DR });
    for (let i = 0; i <= 10; i++) b.box((-1.34 + X) / 2, 2.34, (i - 5) * ROZT, X + 1.34, 2.2, 0.05, DR);
    for (let i = 0; i < 10; i++) { const z = okno(i); stenaCh(b, z, 0xb4702f, RAM); b.box(X + 0.03, F + 1.62, z - 0.64, 0.008, 0.2, 0.26, 0x2459a6).box(X + 0.036, F + 1.62, z - 0.64, 0.004, 0.09, 0.06, 0xffffff); if (i === 9) { sluzba(b, z); continue; }
      for (const d of [-1, 1]) { const q = z - d * 0.6; [0.42, 1.1, 1.74].forEach((y, k) => lezadlo(b, F + y, q, d, k, r, lezia)); b.box(-0.37, F + 0.18, q - d * 0.04, 1.86, 0.36, 0.5, DR2); S.push({ x: -0.2, z: z - d * 0.52, ry: d > 0 ? Math.PI : 0 }); b.box(-1.31, F + 0.7, z - d * 0.17, 0.02, 0.24, 0.2, 0xd9b48a); }
      for (const k of [-0.16, 0.16]) b.rod([-1.22, F + 0.02, z + k], [-1.3, F + 1.9, z + k], 0.013, 0xc9cdce, 7); for (let k = 0; k < 6; k++) b.box(-1.235 - k * 0.011, F + 0.28 + k * 0.29, z, 0.06, 0.025, 0.32, CI); // rebrík pri okne
      b.box(-0.2, 3.42, z, 0.24, 0.05, 0.4, 0xfff6e2).box(X - 0.05, 3.28, z, 0.03, 0.12, 0.2, 0xc4261d); }
    b.rod([1.27, 2.0, -9.2], [1.27, 2.0, 9.2], 0.017, OC, 8); return { b, S, lezia };
  },
  os: [[-11.9, 0], [-10.9, 0.1], [-10.5, 0.96], [10.5, 0.96], [10.9, 0.1], [11.9, 0]], chodba: [[0.74, 1.2, -10.8, 10.8], ...W.flatMap((_, i) => [[0.35, 0.8, okno(i) - 0.2, okno(i) + 0.2], [i === 9 ? -0.85 : -1.0, 0.45, okno(i) - 0.14, okno(i) + 0.14]])],
};
