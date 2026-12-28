// Služobný vozeň BDs a BDsee ZSSK (rady 50 56 82-40 a 82-48, Waggonbau Bautzen 1974 až 1981): 24,5 m, 40 miest v piatich oddieloch po 8, batožinový priestor s bicyklami a služobný oddiel vlakvedúceho, 140 km/h.
// Od predného konca (−z): WC, päť oddielov, umyváreň, batožinový priestor s dvojkrídlovými dverami na oboch stranách a služobný oddiel s arkierovým oknom. Chodbička vedie vpravo cez celý vozeň.
import { skrina, vnutro, svetla, okna, okno, F, HW, OC, ROZT, STROP } from './spolocne.js';
import { stenaCh, bodky, X, CER, PASB, LAT, MOD, CI } from './bc.js';
import { bicykel } from './pripojny.js';
import { znakBicykla } from './bdghmeer.js';
import { nahoda } from './ludia.js';

const W5 = okna(0, 4, 1.24).map((o) => [...o, 0.44]), ZU = 1.7, ZS = 5.9, ZK = 10.5, ZD = 3.6, ZA = 7.3, KR = 0xe6e0cf, RAM = 0x8fa3b4, DR = 0xa8652e, BI = 0xf0efe8, uz = (z, s, v, t) => [z - s / 2, z + s / 2, 2.06, 2.98, v, t];
const L = [...W5, uz(0.86, 0.6, 0.4, 1), uz(ZA, 0.6, 0, 1), uz(9.75, 1.1, 0.4, 1)], P = [uz(-9.95, 0.72, 0.4), ...L];

/** lavica pre štyroch: dve dvojsedadlá s ušami pri hlave a opierkou v strede; d = +1 pozerá na +z, K = [sedák, operadlo, uši a opierky, bodky, bodky, bodky aj na operadle] */
export function lavica(b, z, d, r, S, K = [LAT, LAT, MOD, 0x8fc0f4, 0xe59a62, 1]) {
  const t = -d * 0.13, C = Math.cos(t), Q = Math.sin(t), yc = F + 0.86, zc = z - d * 0.26; for (const x of [-0.84, 0.06]) { b.box(x, F + 0.4, z + d * 0.03, 0.84, 0.15, 0.54, K[0]).box(x, yc, zc, 0.82, 0.86, 0.1, K[1], 0, t); if (K[5]) bodky(b, (u, v) => [x + u, yc + v * C - d * 0.0535 * Q, zc + v * Q + d * 0.0535 * C], -0.38, 0.35, -0.36, 0.38, 16, r, d < 0, K[3], K[4]); bodky(b, (u, v) => [x + u, F + 0.4775, z + d * (0.03 - v)], -0.38, 0.35, -0.24, 0.2, 8, r, d < 0, K[3], K[4]); }
  for (const x of [-1.27, -0.39, 0.5]) b.box(x, F + 1.22, z - d * 0.2, 0.08, 0.24, 0.18, K[2]); b.box(-0.39, F + 0.72, z - d * 0.12, 0.07, 0.4, 0.1, K[2]); for (const x of [-1.3, 0.53]) b.box(x, F + 0.58, z + d * 0.02, 0.05, 0.2, 0.4, K[2]); b.box(-0.39, F + 0.18, z - d * 0.04, 1.7, 0.3, 0.4, 0x55595b); for (const x of [-1.05, -0.62, -0.16, 0.27]) S.push({ x, z, ry: d > 0 ? Math.PI : 0 });
}
/** dve police nad sebou na strane d */
export function police(b, z, d, r) { for (const [y, a] of [[3.12, 0.4], [2.82, 0.26]]) { for (let k = 0; k < 4; k++) b.rod([-1.32, y, z - d * (0.88 - k * a / 3)], [X - 0.03, y, z - d * (0.88 - k * a / 3)], 0.009, OC, 5); for (const x of [-1.2, 0.46]) b.box(x, y - 0.015, z - d * (0.88 - a / 2), 0.03, 0.02, a, 0x8d9394); } for (let k = 0; k < 3; k++) if (r() < 0.45) b.box(-1.02 + k * 0.55, 3.23, z - d * 0.7, 0.42, 0.19, 0.32, [0x2c4f70, 0x7a2a24, 0x33302e, 0x37553a][r() * 4 | 0]); }
/** batožinové dvere so zamrežovanými okienkami; K = [farba dolu, farba hore, škáry] */
export function vrata(b, s, ZD, K = [0xdedacb, 0xa8161c, 0x6e1014], sch = 0x24282a) {
  const x = s * (HW + 0.012), t = (y, z, h, l, c, o = 0) => b.box(x + s * o, y, z, 0.03, h, l, c); for (const k of [-0.42, 0.42]) { t(1.51, ZD + k, 0.82, 0.8, K[0]); t(2.6, ZD + k, 1.36, 0.8, K[1]); t(2.68, ZD + k, 0.86, 0.3, 0x1b2a30, 0.006); for (let i = 0; i < 9; i++) t(2.3 + i * 0.095, ZD + k, 0.014, 0.3, OC, 0.012); } // batožinové dvere so zamrežovanými okienkami
      for (const k of [-0.84, 0, 0.84]) t(2.18, ZD + k, 2.2, 0.03, K[2], 0.006); t(3.3, ZD, 0.04, 1.74, 0x24282a, 0.02); b.rod([x + s * 0.03, 1.75, ZD - 0.08], [x + s * 0.03, 2.1, ZD - 0.08], 0.014, OC, 7).rod([x + s * 0.03, 1.75, ZD + 0.08], [x + s * 0.03, 2.1, ZD + 0.08], 0.014, OC, 7); for (const y of [0.62, 0.86]) b.box(s * 1.36, y, ZD, 0.2, 0.03, 1.3, sch);
}
/** arkierové okno služobného oddielu */
export function arkier(b, s, ZA, CER_ = CER) {
  const a = s * (HW + 0.07); b.box(a, 3.06, ZA, 0.14, 0.08, 0.98, CER_).box(a, 1.96, ZA, 0.14, 0.08, 0.98, CER_); for (const k of [-0.32, 0.32]) b.box(a, 2.52, ZA + k, 0.14, 1.06, 0.05, CER_); for (const k of [-0.46, 0.46]) b.box(a, 2.52, ZA + k, 0.14, 1.06, 0.03, CER_).box(a + s * 0.02, 2.52, ZA + k * 0.85, 0.07, 0.9, 0.1, 0x1b2a30); // arkierové okno
}
export const bds = {
  id: 'BDS', nazov: 'Služobný vozeň BDs s batožinou', napis: ['', ''], obsad: 0.5, zad: [[0.5, 1.34], [-1.34, 1.34]], priecky: [[0.92, 0.84, -10.6, -0.79]], wc: [{ x: 0.5, s: 1, h: 1.84, z: -9.95 }], roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 37000, bv: 59 },
  texty: [['SK-ZSSK  BDsee  50 56 82-48 017-1', 0.085, 1.02, 0.6, '#23282b', HW + 0.006], ['140 km/h', 0.07, 1.02, -6.4, '#23282b', HW + 0.006], ['2', 0.3, 2.78, -9.27, '#f1f1ec', HW + 0.006]],
  exterier: () => skrina({ L, P, pas: PASB, celo: CER, dvereF: CER, linka: false, cire: [[1, -1], [1, 1], [-1, 1]],
    znak(b, s) {
      const x = s * (HW + 0.012), t = (y, z, h, l, c, o = 0) => b.box(x + s * o, y, z, 0.03, h, l, c); vrata(b, s, ZD); arkier(b, s, ZA);
      for (const [y, z, h, l] of [[2.78, 5.3, 0.014, 0.36], [2.42, 5.3, 0.014, 0.36], [2.6, 5.12, 0.36, 0.014], [2.6, 5.48, 0.36, 0.014], [2.58, 5.3, 0.16, 0.22], [2.68, 5.3, 0.03, 0.08]]) t(y, z, h, l, 0xf1f1ec, -0.006); znakBicykla(b, s * (HW + 0.006), 5.3); // kufor a bicykel
      t(1.5, -0.1, 0.4, 0.3, 0xc9c5b6, -0.004); for (let i = 0; i < 6; i++) t(1.36 + i * 0.056, -0.1, 0.016, 0.26, 0x8d9294, 0.004);
    } }),
  svetla() { return svetla([-0.4, 0.97], -9, 9.1); },
  interier() {
    const r = nahoda(8248), S = [], b = vnutro({ L, P, zad: [[0.5, 1.34], [-1.34, 1.34]], koberec: 0, podlaha: 0x4a4c4e, zaves: 0x9aa3ab, steny: KR, spodok: 0xd9d2bf }), xm = (X - 1.34) / 2, l = X + 1.34;
    for (let i = 0; i <= 5; i++) { const z = (i - 5) * ROZT; b.box(xm, 2.34, z, l, 2.2, 0.05, KR); for (const s of [-1, 1]) if ((i || s > 0) && (i < 5 || s < 0)) b.box(xm, F + 1.62, z + s * 0.028, l - 0.04, 0.56, 0.008, DR); }
    for (let i = 0; i < 5; i++) { const z = okno(i); stenaCh(b, z, KR, RAM); for (const d of [-1, 1]) { lavica(b, z - d * 0.6, d, r, S); police(b, z, d, r); b.box(-1.2, F + 0.72, z - d * 0.2, 0.24, 0.025, 0.3, BI); }
      b.box(-1.29, F + 0.6, z, 0.08, 0.22, 0.2, 0x6d7375).box(-0.37, 3.43, z, 0.9, 0.04, 0.16, 0xfff6e2); if (r() < 0.6) b.rod([-1.18, F + 0.735, z + 0.24], [-1.18, F + 0.93, z + 0.24], 0.03, 0x6fb4d8, 10); }
    // --- umyváreň so zavretými dverami
    b.box(X, 2.34, (0 + ZU) / 2, 0.05, 2.2, ZU, KR).box(xm, 2.34, ZU, l, 2.2, 0.05, KR).box(X + 0.03, 2.27, 0.86, 0.012, 2.0, 0.66, 0xd2ccb8).box(X + 0.045, F + 1.0, 1.1, 0.03, 0.03, 0.12, OC).box(X + 0.038, F + 1.5, 0.86, 0.004, 0.14, 0.14, 0x2459a6);
    // --- batožinový priestor: posuvné dvere sú otvorené, bicykle na hákoch, balíky a kočík
    const o0 = ZD - 0.75, o1 = ZD + 0.75; b.box(X, 2.34, (ZU + o0) / 2, 0.05, 2.2, o0 - ZU, KR).box(X, 2.34, (o1 + ZS) / 2, 0.05, 2.2, ZS - o1, KR).box(X, 3.33, ZD, 0.05, 0.24, 1.5, KR).box(X + 0.05, 2.27, o1 + 0.72, 0.03, 2.04, 1.42, 0xc9c6bb).rod([X + 0.08, F + 0.9, o1 + 0.14], [X + 0.08, F + 1.15, o1 + 0.14], 0.014, OC, 7).box(xm, 2.34, ZS, l, 2.2, 0.05, KR);
    [0x2459a6, 0xc4261d, 0x2f8a4a, 0xe0a020].forEach((c, i) => bicykel(b, -1.1 + i * 0.36, F + 0.4, ZS - 0.4, c)); b.box(-0.5, F + 1.84, ZS - 0.06, 1.6, 0.06, 0.05, OC); const F5 = [0xa3814f, 0xb8925a, 0x7a2a24, 0x2c4f70, 0x33302e]; for (let i = 0; i < 9; i++) { const h = 0.26 + r() * 0.24; b.box(-1.08 + (i % 3) * 0.45, F + h / 2 + (i > 5 ? 0.52 : 0), ZU + 0.34 + (i % 6 / 3 | 0) * 0.52, 0.38, h, 0.44, F5[r() * 5 | 0], (r() - 0.5) * 0.2); }
    for (const [x, s] of [[-1.315, 1], [1.315, -1]]) { for (const k of [-0.42, 0.42]) b.box(x, 2.27, ZD + k, 0.03, 2.04, 0.8, 0xd2ccb8).box(x + s * 0.018, 2.68, ZD + k, 0.008, 0.86, 0.3, 0x9fb3b8); b.box(x + s * 0.02, 2.0, ZD, 0.03, 0.3, 0.1, 0x55595b); }
    // --- služobný oddiel vlakvedúceho: stôl pod oknom, stolička, priehradky na zásielky, lavica
    const d0 = 7.0, d1 = 7.68; b.box(X, 2.34, (ZS + d0) / 2, 0.05, 2.2, d0 - ZS, KR).box(X, 2.34, (d1 + ZK) / 2, 0.05, 2.2, ZK - d1, KR).box(X, 3.34, (d0 + d1) / 2, 0.05, 0.22, d1 - d0, KR).box(xm, 2.34, ZK, l, 2.2, 0.05, KR); for (const k of [d0, d1]) b.box(X, 2.26, k, 0.06, 2.02, 0.03, RAM);
    b.box(-1.08, F + 0.74, 7.5, 0.5, 0.04, 2.2, 0xd8d2c0).box(-1.1, F + 0.62, 7.5, 0.44, 0.2, 2.1, 0x8d9394).box(-1.04, F + 0.78, 7.1, 0.3, 0.02, 0.22, 0xf6f3ea).box(-1.12, F + 0.86, 7.9, 0.2, 0.18, 0.24, 0x2b2f31).box(-0.55, F + 0.44, 7.4, 0.42, 0.07, 0.42, LAT).box(-0.36, F + 0.78, 7.4, 0.05, 0.4, 0.4, LAT, 0, 0); for (const i of [-1, 1]) for (const k of [-1, 1]) b.rod([-0.55 + i * 0.17, F, 7.4 + k * 0.17], [-0.55 + i * 0.17, F + 0.42, 7.4 + k * 0.17], 0.013, OC, 6);
    b.box(-0.75, F + 1.5, ZS + 0.16, 1.1, 0.9, 0.26, 0xb9b09a); for (let i = 0; i < 12; i++) b.box(-1.2 + (i % 4) * 0.3, F + 1.2 + (i >> 2) * 0.29, ZS + 0.294, 0.26, 0.24, 0.008, i % 5 ? 0x6d675c : 0xf0ece0); b.box(-0.5, F + 0.4, 10.12, 1.5, 0.14, 0.6, LAT).box(-0.5, F + 0.18, 10.14, 1.46, 0.3, 0.54, 0x55595b).box(-0.5, F + 0.8, 10.41, 1.5, 0.64, 0.1, LAT).box(0.38, F + 0.95, 8.9, 0.36, 1.9, 0.8, 0xd2ccb8);
    b.rod([1.27, 2.0, -9.2], [1.27, 2.0, 0.2], 0.017, OC, 8).box(1.29, F + 0.9, 8.5, 0.06, 0.42, 0.3, 0xc4261d); return { b, S };
  },
  os: [[-11.9, 0], [-10.9, 0.1], [-10.5, 0.96], [10.4, 0.96], [10.9, 0.1], [11.9, 0]],
  chodba: [[0.74, 1.18, -10.8, 11.0], [-0.3, 1.18, 10.62, 11.2], ...W5.flatMap((_, i) => [[0.35, 0.8, okno(i) - 0.2, okno(i) + 0.2], [-0.95, 0.45, okno(i) - 0.14, okno(i) + 0.14]]), [0.35, 0.8, ZD - 0.6, ZD + 0.6], [-0.9, 0.45, ZD - 0.45, ZD + 0.6], [0.35, 0.8, 7.14, 7.54], [-0.2, 0.45, 7.14, 7.9], [-0.2, 0.08, 7.8, 9.5]],
};
