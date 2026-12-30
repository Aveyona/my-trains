// Prípojný veľkopriestorový vozeň Bdt (rad 21-08, Vagónka Studénka): dva oddiely so 6 a 5 oknami, 88 miest na laviciach 2 + 2, spádové osobné vlaky.
import { skrina, vnutro, svetla, polica, okna, F, OC } from './spolocne.js';
import * as THREE from 'three';
import { nahoda } from './ludia.js';

const N = 11, R = 1.72, okno = (i) => (i - 5) * R, OK = okna(0, N - 1, 1.36, undefined, undefined, okno), STEN = okno(5) + R / 2;
const ZEL = 0x3f9446, ORA = 0xd9652f, CERV = 0x741c20, CERV2 = 0x5c1519, KOV = 0x7d8385, LAM = 0xd8cfb4;
/** okno pri mieste na bicykle je číre, záchody majú mliečne sklo */
const BIC = [9.72, 10.22, 2.19, 2.81], P = [...OK, BIC];

/** dvojmiestna lavica z koženky; q = +1 pozerá smerom +z */
export function lavica(b, x, z, q, SED = CERV, SED2 = CERV2) {
  b.box(x, F + 0.41, z + q * 0.03, 1.0, 0.13, 0.46, SED).box(x, F + 0.82, z - q * 0.26, 1.0, 0.7, 0.09, SED, 0, -q * 0.12).box(x, F + 1.18, z - q * 0.305, 1.0, 0.09, 0.1, SED2, 0, -q * 0.12);
  b.box(x, F + 0.83, z - q * 0.212, 0.014, 0.6, 0.012, SED2, 0, -q * 0.12).box(x, F + 0.478, z + q * 0.03, 0.014, 0.006, 0.44, SED2);
  b.box(x, F + 0.32, z, 0.96, 0.05, 0.4, 0x4a4d4f); for (const k of [-0.42, 0.42]) b.box(x + k, F + 0.15, z - q * 0.04, 0.035, 0.3, 0.3, 0x55595b);
  const u = x - Math.sign(x) * 0.515; b.box(u, F + 0.62, z + q * 0.0, 0.03, 0.04, 0.36, 0x26292b).box(u, F + 0.45, z - q * 0.15, 0.025, 0.36, 0.05, KOV); b.rod([u, F + 1.16, z - q * 0.3], [u, F + 1.3, z - q * 0.31], 0.014, OC, 6).rod([u, F + 1.3, z - q * 0.31], [x - Math.sign(x) * 0.36, F + 1.22, z - q * 0.31], 0.014, OC, 6);
}
/** priečka s dvernou medzerou uprostred a sklom hore */
export function priecka(b, z, vpravo = true) {
  for (const s of vpravo ? [-1, 1] : [-1]) { b.box(s * 0.895, F + 0.5, z, 0.89, 1.0, 0.04, LAM).box(s * 0.895, F + 2.05, z, 0.89, 0.2, 0.04, LAM).box(s * 0.88, F + 1.02, z, 0.92, 0.04, 0.05, OC); for (const x of [0.44, 1.32]) b.box(s * x, F + 1.07, z, 0.045, 2.14, 0.055, KOV); }
  b.box(0, F + 2.1, z, vpravo ? 2.64 : 1.0, 0.09, 0.055, KOV);
}
export function bicykel(b, x, y, z, c) { // zavesený za predné koleso na priečke za z, kolesá v rovine YZ
  const T = (yy) => b.geo(new THREE.TorusGeometry(0.33, 0.018, 6, 22), 0x17181a, new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(x, yy, z)), A = [x, y, z], B = [x, y + 1.05, z], k = [x, y + 0.45, z], s = [x, y + 0.35, z - 0.4], h = [x, y + 0.88, z - 0.4]; T(A[1]); T(B[1]);
  for (const [p, q] of [[A, k], [A, s], [k, s], [s, h], [k, h], [h, B]]) b.rod(p, q, 0.015, c, 6); b.box(x, y + 0.33, z - 0.45, 0.08, 0.22, 0.05, 0x151515).rod([x - 0.17, y + 0.92, z - 0.44], [x + 0.17, y + 0.92, z - 0.44], 0.012, 0x222222, 6); b.rod([x, y + 1.36, z], [x, y + 1.42, z + 0.33], 0.014, KOV, 6);
}
export const pripojny = {
  id: 'BT', nazov: 'Prípojný vozeň osobného vlaku 2. triedy', napis: ['2', 'Bdt  bicykle'], napisF: ['#f2dc2a', '#f4f1e2'], obsad: 0.5, zad: [[-0.42, 0.42], [-0.42, 0.42]], /* pri bicykloch vpravo vzadu nie je WC */ zadWC: [[-0.42, 0.42], [-0.42, 1.34]], roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 34000, bv: 50 },
  exterier: () => skrina({ L: OK, P, pas: [[0.96, 3.34, ZEL]], celo: ZEL, dvereF: ORA, linka: false, cire: [[1, 1]], mriezka: [-1, okno(5) + 0.86, 1.5] }),
  svetla: () => svetla([0], -8.4, 8.6),
  interier() {
    const r = nahoda(23), b = vnutro({ L: OK, P, zad: [[-0.42, 0.42], [-0.42, 1.34]], koberec: 0, zaves: 0, steny: 0xe6dfc9, spodok: 0xb9a984, podlaha: 0x5a5d58 }), S = [], sz = R / 2 - 0.3;
    for (let i = 0; i < N; i++) for (const s of [-1, 1]) {
      for (const q of [-1, 1]) { const z = okno(i) - q * sz; lavica(b, s * 0.8, z, q); for (const x of [0.55, 1.05]) S.push({ x: s * x, z, ry: q > 0 ? Math.PI : 0 }); }
      b.box(s * 1.2, F + 0.72, okno(i), 0.24, 0.025, 0.3, 0xc9b48c).box(s * 1.27, F + 0.56, okno(i), 0.12, 0.22, 0.2, 0x4a4d4f); if (r() < 0.3) b.rod([s * 1.18, F + 0.735, okno(i) + 0.05], [s * 1.18, F + 0.93, okno(i) + 0.05], 0.032, r() < 0.5 ? 0x6fb4d8 : 0x8c3a24, 10);
    }
    for (const s of [-1, 1]) { polica(b, s, -9.2, STEN - 0.1, r, 0.4); polica(b, s, STEN + 0.1, 9.2, r, 0.4); }
    priecka(b, STEN); priecka(b, -9.335); priecka(b, 9.335);
    // miesto na bicykle a tri sklápacie sedadlá pri zadnom nástupe
    b.box(0.88, F + 1.07, 10.55, 0.92, 2.14, 0.04, LAM); bicykel(b, 0.7, F + 0.38, 10.19, 0x2459a6); bicykel(b, 1.06, F + 0.38, 10.19, 0xc4261d);
    for (let i = 0; i < 2; i++) { const z = 9.58 + i * 0.4; b.box(1.29, F + 0.62, z, 0.05, 0.4, 0.36, CERV).box(1.31, F + 0.42, z, 0.04, 0.05, 0.34, KOV); } b.box(0.62, F + 0.62, 9.39, 0.36, 0.4, 0.05, CERV).box(0.62, F + 0.42, 9.37, 0.32, 0.05, 0.03, KOV);
    b.box(0.88, F + 2.05, 9.335, 0.34, 0.16, 0.05, 0x2459a6).box(0.88, F + 2.05, 9.335, 0.22, 0.03, 0.056, 0xffffff);
    return { b, S };
  },
  os: [[-11.9, 0], [11.9, 0]], chodba: [[-0.22, 0.22, -10.8, 10.8], [-0.22, 0.5, 9.6, 10.1]],
};
