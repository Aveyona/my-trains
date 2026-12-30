// Oddielový vozeň B ZSSK (rad 51 56 20-41, Waggonbau Bautzen 1974 až 1985): 24,5 m, 38 t, desať oddielov po 8 miest, 140 km/h.
// Vľavo oddiely s dvoma lavicami, vpravo chodbička. Červené poťahy sedadiel z roku 2019, nad operadlami drevený obklad, dve police na batožinu nad sebou.
import { skrina, vnutro, svetla, okna, okno, F, HW, OC, ROZT } from './spolocne.js';
import { stenaCh, X, CER, PASB } from './bc.js';
import { lavica, police } from './bds.js';
import { nahoda } from './ludia.js';

const W = okna(0, 9, 1.24).map((o) => [...o, 0.44]), P = [...W, ...[-1, 1].map((e) => [e * 9.95 - 0.36, e * 9.95 + 0.36, 2.06, 2.98, 0.4])], ZAD = [[0.5, 1.34], [0.5, 1.34]], KR = 0xe6dcc4, RAM = 0x7d8578, DR = 0xb8742c, BI = 0xf0efe8, K = [0xb01a28, 0x8a1434, 0x74102c, 0xe9c3c0, 0xd86a6a, 0], xm = (X - 1.34) / 2, l = X + 1.34;

export const b2 = {
  id: 'BC', nazov: 'Oddielový vozeň B 2. triedy', napis: ['', ''], obsad: 0.55, zad: ZAD, roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 38000, bv: 58 },
  texty: [['SK-ZSSK  B  51 56 20-41 984-3', 0.085, 1.02, 1.6, '#23282b', HW + 0.006], ['140 km/h', 0.07, 1.02, -4.4, '#23282b', HW + 0.006], ...[-1, 1].map((e) => ['2', 0.3, 2.76, e * 9.29, '#f1f1ec', HW + 0.006])],
  exterier: () => skrina({ L: W, P, pas: PASB, celo: CER, dvereF: CER, linka: false, cire: [[1, -1], [1, 1]] }), svetla: () => svetla([-0.4, 0.97]),
  interier() {
    const r = nahoda(2041), S = [], b = vnutro({ L: W, P, zad: ZAD, koberec: 0, podlaha: 0x5a5e60, zaves: 0, steny: KR, spodok: 0xd9cfb6 });
    for (let i = 0; i <= 10; i++) { const z = (i - 5) * ROZT; b.box(xm, 2.34, z, l, 2.2, 0.05, KR); for (const s of [-1, 1]) if ((i || s > 0) && (i < 10 || s < 0)) b.box(xm, F + 1.62, z + s * 0.028, l - 0.04, 0.56, 0.008, DR); }
    for (let i = 0; i < 10; i++) { const z = okno(i); stenaCh(b, z, KR, RAM); for (const d of [-1, 1]) { lavica(b, z - d * 0.6, d, r, S, K); police(b, z, d, r); b.box(-1.2, F + 0.72, z - d * 0.2, 0.24, 0.025, 0.3, BI); }
      b.box(-1.29, F + 0.6, z, 0.08, 0.22, 0.2, 0x6d7375).box(-1.245, F + 0.62, z, 0.006, 0.08, 0.08, 0x2459a6).box(-0.37, 3.43, z, 0.9, 0.04, 0.16, 0xfff6e2).box(X - 0.03, 3.3, z - 0.18, 0.012, 0.16, 0.22, 0xc4261d).box(X + 0.03, F + 1.62, z - 0.64, 0.01, 0.24, 0.24, 0x9a8f72).cislo(i + 1, X + 0.036, F + 1.62, z - 0.64, 0.14, 0xf4f1e6); if (r() < 0.45) b.rod([-1.18, F + 0.735, z + 0.24], [-1.18, F + 0.93, z + 0.24], 0.03, r() < 0.5 ? 0x6fb4d8 : 0x8c3a24, 10); }
    b.rod([1.27, 2.0, -9.2], [1.27, 2.0, 9.2], 0.017, OC, 8); return { b, S };
  },
  os: [[-11.9, 0], [-10.9, 0.1], [-10.5, 0.96], [10.5, 0.96], [10.9, 0.1], [11.9, 0]], chodba: [[0.74, 1.2, -10.8, 10.8], ...W.flatMap((_, i) => [[0.35, 0.8, okno(i) - 0.2, okno(i) + 0.2], [-0.95, 0.45, okno(i) - 0.14, okno(i) + 0.14]])],
};
