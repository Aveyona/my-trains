// Lôžkový vozeň WLAB ZSSK (rad 51 56 70-40, Görlitz 1978 až 1985, úprava vnútra 2017): 24,5 m, 45 t, desať oddielov po tri lôžka a oddiel sprievodcu, 140 km/h.
// Lôžka sú nad sebou na jednej strane oddielu, oproti rebrík, záves a pri okne rohový stolík s umývadlom. Chodbička je vpravo, na oboch koncoch WC.
import * as THREE from 'three';
import { skrina, vnutro, svetla, okna, F, HW, OC } from './spolocne.js';
import { nahoda } from './ludia.js';

const R0 = 1.69, X = 0.6, CER = 0xb3181e, BIE = 0xe8e4d6, BI = 0xf4f3ee, CI = 0x17191b;
const ZAD = [[0.5, 1.34], [0.5, 1.34]];

/** lôžko naprieč vozňom: čalúnený rám, matrac s posteľnou bielizňou, vankúš a zábrana */
function lozko(b, y, z, lezia, hore, { MOD }) { b.box(-0.37, y, z, 1.86, 0.1, 0.62, MOD).box(-0.37, y + 0.08, z, 1.82, 0.07, 0.58, BI).box(-1.1, y + 0.15, z, 0.34, 0.09, 0.46, 0xffffff).box(-0.1, y + 0.122, z, 1.2, 0.02, 0.56, 0xeae6da); if (hore) { b.rod([-0.55, y + 0.3, z + 0.3], [0.1, y + 0.3, z + 0.3], 0.012, OC, 7); for (const x of [-0.55, 0.1]) b.rod([x, y + 0.02, z + 0.3], [x, y + 0.3, z + 0.3], 0.012, OC, 7); for (const x of [-1.24, 0.5]) b.rod([x, y, z + 0.28], [x, y + 0.6, z - 0.24], 0.008, CI, 5); } lezia.push([-0.37, y + 0.12, z]); }
function oddiel(b, z, S, lezia, r, K) {
  const { DR, DR2, ZAV, ZA2, DOS } = K;
  const q = z - 0.5; [0.42, 1.12, 1.76].forEach((y, k) => lozko(b, F + y, q, lezia, k, K)); b.box(-0.37, F + 0.19, q, 1.84, 0.36, 0.56, DR2); S.push({ x: -0.25, z: z - 0.42, ry: Math.PI });
  // rohový stolík s umývadlom, skrinka so zrkadlom, záves, rebrík a vešiaky na opačnej stene
  b.box(-1.06, F + 0.4, z + 0.62, 0.52, 0.8, 0.38, DR).box(-1.05, F + 0.82, z + 0.6, 0.56, 0.03, 0.42, DOS).box(-1.05, F + 0.81, z + 0.39, 0.56, 0.05, 0.012, OC).rod([-1.08, F + 0.835, z + 0.62], [-1.08, F + 0.842, z + 0.62], 0.13, 0xc9d2d4, 18).rod([-1.22, F + 0.84, z + 0.76], [-1.14, F + 0.98, z + 0.7], 0.012, OC, 7).box(-1.06, F + 1.5, z + 0.76, 0.5, 0.7, 0.12, DR).box(-1.06, F + 1.5, z + 0.695, 0.44, 0.6, 0.008, 0x9fb4bd).box(-1.06, F + 1.92, z + 0.72, 0.4, 0.05, 0.08, 0xfff0cc);
  for (let i = 0; i < 6; i++) b.box(-0.72 + i * 0.05, F + 0.98, z + 0.76 + (i % 2) * 0.02, 0.052, 1.86, 0.03, i % 2 ? ZAV : ZA2); for (const x of [0.02, 0.34]) b.rod([x, F + 0.02, z + 0.66], [x, F + 1.8, z + 0.78], 0.014, 0xc9cdce, 7); for (let k = 0; k < 6; k++) b.box(0.18, F + 0.25 + k * 0.28, z + 0.675 + k * 0.019, 0.32, 0.03, 0.07, 0x3a2f2a); for (const x of [-0.36, -0.24]) b.rod([x, F + 1.62, z + 0.81], [x, F + 1.6, z + 0.74], 0.01, OC, 6);
  b.box(-1.31, F + 0.26, z - 0.02, 0.05, 0.42, 0.62, 0xeeece4); for (let i = 0; i < 6; i++) b.box(-1.283, F + 0.42, z - 0.27 + i * 0.1, 0.004, 0.05, 0.04, 0x6d7375); b.box(-0.2, F + 0.006, z + 0.36, 1.6, 0.01, 0.08, 0xa82a26); if (r() < 0.6) b.rod([-0.88, F + 0.84, z + 0.5], [-0.88, F + 1.02, z + 0.5], 0.028, 0x6fb4d8, 10); b.box(-0.1, 3.25, z + 0.66, 1.2, 0.03, 0.3, OC);
}
/** oddiel sprievodcu: lôžko, stôl pri okne, chladnička a skriňa s pohármi */
function sluzba(b, z, { DR2 }) { const q = z - 0.5; b.box(-0.37, F + 0.24, q, 1.86, 0.46, 0.6, 0x5a1a24).box(-0.37, F + 0.5, q, 1.86, 0.08, 0.62, 0x7a2430).box(-1.1, F + 0.6, q, 0.34, 0.1, 0.46, 0xffffff).box(-1.1, F + 0.74, z + 0.2, 0.46, 0.03, 0.76, BI).box(-0.98, F + 0.42, z + 0.66, 0.6, 0.84, 0.32, BI).box(-0.98, F + 0.42, z + 0.495, 0.56, 0.78, 0.01, 0xdfe3e4).box(-0.9, F + 1.5, z + 0.7, 0.8, 0.9, 0.24, DR2); for (let i = 0; i < 8; i++) b.rod([-1.2 + (i % 4) * 0.16, F + 1.3 + (i >> 2) * 0.36, z + 0.56], [-1.2 + (i % 4) * 0.16, F + 1.4 + (i >> 2) * 0.36, z + 0.56], 0.035, 0xdbe7ea, 9); b.box(-1.0, F + 1.8, q - 0.24, 0.6, 0.5, 0.1, 0x3a3e40); for (let i = 0; i < 6; i++) b.rod([-1.2 + i * 0.09, F + 1.8, q - 0.19], [-1.2 + i * 0.09, F + 1.8, q - 0.18], 0.02, [0x2fa65c, 0xe8b01e, 0xc4261d][i % 3], 8); }

/** K = údaje typu: N = oddiely vrátane oddielu sprievodcu, D = predĺženie oproti 24,5 m, DR a DR2 = steny a soklík, MOD = čalúnenie, ZAV a ZA2 = záves */
function vozen(K) {
  const { N, D, DR, DR2 } = K, ow = (i) => (i - (N - 1) / 2) * R0, OK = okna(0, N - 1, 1.1, undefined, undefined, ow);
  return {
    id: K.id, nazov: K.nazov, napis: ['', ''], ...K.hl, obsad: 0, lozka: 0.55, zad: ZAD, roz: K.roz,
    texty: K.texty,
    exterier: () => skrina({ L: OK, P: OK, d: D, pas: [[0.96, 1.9, BIE], [1.9, 3.34, CER]], celo: CER, dvereF: CER, linka: false, ...K.ext, znak(b, s) { const x = s * (HW + 0.006), z = 9.34 + D, T = (y, q, h, l) => b.box(x, y, q, 0.008, h, l, 0xf1f1ec); for (const k of [-1, 1]) { T(2.62 + k * 0.13, z, 0.014, 0.34); T(2.62, z + k * 0.17, 0.27, 0.014); } T(2.6, z, 0.03, 0.24); T(2.62, z - 0.12, 0.13, 0.016); T(2.58, z + 0.12, 0.07, 0.016); T(2.64, z - 0.07, 0.03, 0.06); } }),
    svetla: () => (D ? svetla([-0.4, 0.97], -ow(N - 1), ow(N - 1), D) : svetla([-0.4, 0.97])),
    interier() {
      const r = nahoda(K.sem), S = [], lezia = [], b = vnutro({ d: D, L: OK, P: OK, zad: ZAD, koberec: [0x2c3036, 0.97], podlaha: 0x3a3e42, zaves: K.zaves, steny: K.steny, spodok: DR });
      for (let i = 0; i <= N; i++) b.box((-1.34 + X) / 2, 2.34, (i - N / 2) * R0, X + 1.34, 2.2, 0.04, DR);
      for (let i = 0; i < N; i++) { const z = ow(i), a = z - R0 / 2, o0 = z - 0.11, o1 = z + 0.53, c = z + R0 / 2; if (i < N - 1) oddiel(b, z, S, lezia, r, K); else sluzba(b, z, K);
        b.box(X, 2.34, (a + o0) / 2, 0.045, 2.2, o0 - a, DR).box(X, 2.34, (o1 + c) / 2, 0.045, 2.2, c - o1, DR).box(X, 3.34, (o0 + o1) / 2, 0.045, 0.2, o1 - o0, DR); for (const k of [o0, o1]) b.box(X, 2.25, k, 0.06, 2.02, 0.03, DR2); b.box(X + 0.028, 2.25, z - 0.46, 0.012, 1.98, 0.6, K.dvere).box(X + 0.045, F + 1.0, z - 0.22, 0.03, 0.03, 0.12, OC).box(X + 0.036, F + 1.5, z - 0.46, 0.006, 0.11, 0.14, i < N - 1 ? 0x3f86cf : 0xc4261d); if (i < N - 1) b.cislo(i + 1, X + 0.04, F + 1.5, z - 0.46, 0.07, 0xffffff); }
      b.rod([1.27, 2.0, -9.2 - D], [1.27, 2.0, 9.2 + D], 0.017, OC, 8); return { b, S, lezia };
    },
    os: [[-11.9 - D, 0], [-10.9 - D, 0.1], [-10.5 - D, 0.96], [10.5 + D, 0.96], [10.9 + D, 0.1], [11.9 + D, 0]], chodba: [[0.74, 1.2, -10.8 - D, 10.8 + D], ...Array.from({ length: N }, (_, i) => [-0.7, 0.86, ow(i) + 0.08, ow(i) + 0.34])],
  };
}
export const wlab = vozen({ id: 'WL', nazov: 'Lôžkový vozeň WLAB', N: 11, D: 0, sem: 7040, roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 45000, bv: 68 }, DR: 0xa5642e, DR2: 0x7e4820, MOD: 0x1d3a86, ZAV: 0x8b979c, ZA2: 0x7a868b, DOS: 0xd9b48a, dvere: 0xb87436, zaves: 0x7f8f9c, steny: 0xc48a4a, texty: [['ZSSK  WLAB  51 56 70-40 063-6', 0.085, 1.12, 1.6, '#23282b', HW + 0.006], ['140 km/h', 0.07, 1.12, -4.4, '#23282b', HW + 0.006], ['LÔŽKOVÝ VOZEŇ', 0.11, 3.16, 8.0, '#f1f1ec', HW + 0.006]] });
// WLABmee (rad 62 56 71-90 001 až 010, Görlitz 1994 a 1995, na Slovensku od roku 1997): 26,4 m, 59 t, jedenásť oddielov po tri lôžka, 200 km/h. Biele steny so zelenými rámami.
export const wlabmee = vozen({ id: 'WLM', nazov: 'Lôžkový vozeň WLABmee', hl: { novy: true }, N: 12, D: 0.95, sem: 7190, roz: { len: 26.4, bogie: 9.15, wheel: 0.46, mass: 59000, bv: 90 }, ext: { novy: true, anteny: true, cire: [[1, -1], [1, 1]], celo: 0xc4161c, dvereF: 0xc4161c, pas: [[0.96, 1.17, 0x8d9294], [1.17, 1.94, 0xe9ebea], [1.94, 3.34, 0xc4161c]] }, DR: 0xe3e7e0, DR2: 0x8fc08c, MOD: 0x565a6c, ZAV: 0xeceee9, ZA2: 0xdfe3dc, DOS: 0xb9d8b2, dvere: 0xcfe2c8, zaves: 0x4c4f55, steny: 0xe6eae2, texty: [['SK-ZSSK  WLABmee  62 56 71-90 003-7', 0.085, 1.065, 1.6, '#23282b', HW + 0.006], ['200 km/h', 0.07, 1.065, -4.4, '#23282b', HW + 0.006], ['LÔŽKOVÝ VOZEŇ', 0.11, 3.16, 9.0, '#f1f1ec', HW + 0.006]] });
