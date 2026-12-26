// Vozne s oddielmi a bočnou chodbičkou vpravo: kupé 2. a 1. triedy, ležadlový, lôžkový a služobný s batožinovým oddielom.
import * as THREE from 'three';
import { skrina, vnutro, svetla, sedadlo, okna, okno, F, OC, ROZT, R, CR, NOVY } from './spolocne.js';
import { nahoda } from './ludia.js';

const X = 0.6, ZLTA = [[0.96, 1.92, R], [1.92, 3.12, CR], [3.12, 3.2, 0xe8bd2c], [3.2, 3.34, R]], NOC = [[0.96, 1.7, 0x23365c], [1.7, 1.78, CR], [1.78, 3.34, 0x23365c]];
/** druh: sed = kupé, lez = ležadlá, loz = lôžka; n = počet oddielov (zvyšok je batožinový priestor) */
function vozen({ druh = 'sed', n = 10, farba = 0x8c3b2e, drevo = 0xa9814f, pas, seed = 21, prva, zaves = 0xa3702c, kob = 0x7a3a2e, pol = 0, novy, steny = 0xe6dfcc }) {
  const L = okna(0, n - 1), P = n < 10 ? [...okna(0, n - 1), ...okna(n, 9, 0.7, 2.75, 2.98)] : okna(), konZ = okno(n - 1) + ROZT / 2, chodba = [[0.74, 1.2, -10.8, 10.8]]; for (let i = 0; i < n; i++) chodba.push([0.35, 0.8, okno(i) - 0.2, okno(i) + 0.2], [-1.0, 0.45, okno(i) - 0.17, okno(i) + 0.17]); if (n < 10) chodba.push([-0.35, 1.2, konZ + 0.3, 9.1]);
  return {
    zad: [[0.5, 1.34], [0.5, 1.34]], exterier: () => skrina({ L, P, pas, novy, batoz: n < 10 ? konZ + 2.6 : 0 }), svetla: () => svetla([-0.4, 0.97]),
    interier() {
      const r = nahoda(seed), b = vnutro({ L, P, zad: [[0.5, 1.34], [0.5, 1.34]], koberec: [kob, 0.97], zaves, steny }), S = [], lezia = [];
      for (let i = 0; i <= n; i++) b.box((-1.34 + X) / 2, 2.34, (i - 5) * ROZT, X + 1.34, 2.2, 0.05, drevo);
      for (let i = 0; i < n; i++) { const z = okno(i), p1 = !!prva || i < pol;
        if (druh === 'sed') for (const d of [-1, 1]) { for (const x of [-1.06, -0.5, 0.06]) { const q = z - d * 0.6; sedadlo(b, x, q, d, p1 && pol ? 0x7a2238 : farba, 0.53, p1); S.push({ x, z: q, ry: d > 0 ? Math.PI : 0 }); } b.box(-0.5, F + 1.55, z - d * 0.9, 0.42, 0.28, 0.02, 0x3d6f8f).box(-0.5, F + 1.55, z - d * 0.893, 0.38, 0.07, 0.02, 0x4f7a42).box(-0.4, 3.0, z - d * 0.72, 1.7, 0.03, 0.36, 0x7d8385); for (let k = 0; k < 3; k++) if (r() < 0.55) b.box(-1.05 + k * 0.55, 3.12, z - d * 0.72, 0.42, 0.2, 0.3, [0x2c4f70, 0x7a2a24, 0x33302e, 0x37553a][r() * 4 | 0]); }
        else for (const d of druh === 'lez' ? [-1, 1] : [1]) { for (const y of druh === 'lez' ? [0.42, 1.08, 1.72] : [0.42, 1.12, 1.78]) { const q = z - d * 0.6; b.box(-0.37, F + y, q, 1.86, 0.09, 0.6, druh === 'lez' ? 0x2f5f86 : 0x6b4a2c).box(-0.37, F + y + 0.075, q, 1.82, 0.07, 0.56, 0xf1efe8).box(-1.1, F + y + 0.15, q, 0.34, 0.09, 0.44, 0xffffff); b.rod([-0.9, F + y + 0.28, q + d * 0.3], [0.1, F + y + 0.28, q + d * 0.3], 0.012, OC, 6); lezia.push([-0.37, F + y + 0.11, q]); } S.push({ x: -0.2, z: z - d * 0.55, ry: d > 0 ? Math.PI : 0 }); for (const k of [-0.1, 0.1]) b.rod([0.45 + k * 0.6, F, z - d * 0.26], [0.45 + k * 0.6, F + 1.75, z - d * 0.26], 0.012, OC, 6); for (let k = 1; k < 6; k++) b.rod([0.39, F + k * 0.28, z - d * 0.26], [0.51, F + k * 0.28, z - d * 0.26], 0.01, OC, 6); }
        if (druh === 'loz') { b.box(-1.02, F + 0.42, z + 0.72, 0.6, 0.84, 0.36, 0x8a6238).box(-1.02, F + 0.86, z + 0.7, 0.64, 0.04, 0.42, 0xf4f4f0).rod([-1.02, F + 0.88, z + 0.68], [-1.02, F + 0.885, z + 0.68], 0.13, 0xc9d2d4, 20).rod([-1.02, F + 0.9, z + 0.84], [-1.02, F + 1.02, z + 0.84], 0.014, OC, 8).box(-1.02, F + 1.45, z + 0.885, 0.5, 0.7, 0.02, 0x9fb4bd).box(-0.15, F + 0.95, z + 0.76, 0.7, 1.9, 0.26, 0x8a6238).box(0.05, F + 1.0, z + 0.62, 0.02, 0.14, 0.02, OC); }
        if (druh !== 'loz') { b.box(-1.16, F + 0.72, z, 0.32, 0.03, 0.36, p1 ? 0x7a4a2a : 0xc9a56b); if (r() < 0.6) b.rod([-1.15, F + 0.735, z], [-1.15, F + 0.92, z], 0.03, 0x6fb4d8, 10); }
        // stena oddielu do chodbičky, posuvné dvere sú odsunuté
        for (const e of [-1, 1]) { const q = z + e * 0.62; if (druh === 'loz') b.box(X, 2.34, q, 0.045, 2.2, 0.58, drevo); else { b.box(X, 1.72, q, 0.045, 0.94, 0.58, drevo).box(X, 3.3, q, 0.045, 0.3, 0.58, drevo); for (const k of [-0.28, 0.28]) b.box(X, 2.67, q + k, 0.045, 0.98, 0.035, 0x6b4e2c); } } b.box(X, 3.32, z, 0.05, 0.28, 0.7, drevo).box(X + 0.03, 3.33, z, 0.012, 0.13, 0.16, 0xf2efe6); b.rod([X + 0.03, 2.2, z + 0.33], [X + 0.03, 2.5, z + 0.33], 0.012, OC);
      }
      if (n < 10) batozina(b, konZ, r); b.rod([1.27, 2.0, -9.2], [1.27, 2.0, konZ], 0.017, OC, 8); return { b, S, lezia };
    },
    os: [[-11.9, 0], [-10.9, 0.1], [-10.5, 0.96], [10.5, 0.96], [10.9, 0.1], [11.9, 0]], chodba,
  };
}
/** batožinový oddiel: bicykle na hákoch, kufre, balíky, stolík sprievodcu */
function batozina(b, z0, r) {
  const T = (x, y, z) => b.geo(new THREE.TorusGeometry(0.33, 0.018, 6, 24), 0x17181a, new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(x, y, z));
  for (let i = 0; i < 5; i++) { const x = -1.12 + i * 0.13, z = z0 + 1.0 + i * 0.1, c = [0xc4261d, 0x2459a6, 0x2f8a4a, 0xe0b21e, 0xdedede][i]; T(x, F + 0.36, z); T(x, F + 0.36, z + 1.05); const p = [x, F + 0.36, z], q = [x, F + 0.36, z + 1.05], s = [x, F + 0.85, z + 0.35], h = [x, F + 0.85, z + 0.85], k = [x, F + 0.36, z + 0.45]; b.rod(p, k, 0.012, c, 6).rod(p, s, 0.012, c, 6).rod(k, s, 0.016, c, 6).rod(s, h, 0.016, c, 6).rod(k, h, 0.016, c, 6).rod(h, q, 0.014, c, 6).box(x, F + 0.93, z + 0.32, 0.08, 0.05, 0.22, 0x151515).rod([x - 0.05, F + 0.98, z + 0.83], [x + 0.05, F + 0.98, z + 0.83], 0.012, 0x222222, 6).rod(h, [x, F + 0.98, z + 0.83], 0.012, c, 6); }
  b.box(-0.86, F + 1.2, z0 + 1.6, 0.9, 0.05, 0.05, OC); for (let i = 0; i < 16; i++) { const h = 0.24 + r() * 0.3; b.box(-1.0 + (i % 3) * 0.42, F + 0.02 + h / 2 + (i > 8 ? 0.5 : 0), z0 + 3.4 + (i % 9 / 3 | 0) * 0.62, 0.36, h, 0.5, [0xa3814f, 0xb8925a, 0x7a2a24, 0x2c4f70, 0x33302e, 0x8a6a3a][r() * 6 | 0], (r() - 0.5) * 0.2); }
  b.box(-0.98, F + 0.74, z0 + 5.9, 0.66, 0.04, 1.1, 0x8a6238).box(-0.98, F + 0.37, z0 + 5.42, 0.6, 0.72, 0.04, 0x8a6238).box(-0.98, F + 0.37, z0 + 6.38, 0.6, 0.72, 0.04, 0x8a6238).box(-1.0, F + 0.77, z0 + 5.8, 0.3, 0.02, 0.22, 0xf0ece0); for (let z = z0 + 0.6; z < z0 + 6.4; z += 1.2) b.box(-1.3, F + 1.0, z, 0.05, 1.9, 0.06, 0x8d9394);
}
export const kupe = { id: 'BC', nazov: 'Kupéový vozeň 2. triedy', napis: ['2', 'B  kupé'], obsad: 0.55, ...vozen({}) };
export const kupePrva = { id: 'A', nazov: 'Kupéový vozeň 1. triedy', napis: ['1', 'A  1. trieda, kupé'], obsad: 0.4, ...vozen({ farba: 0x7a2238, drevo: 0x7d5433, pas: ZLTA, seed: 33, prva: true, zaves: 0x7a2230, kob: 0x5a2030 }) };
export const sluzobny = { id: 'BDS', nazov: 'Služobný vozeň s batožinovým oddielom', napis: ['2', 'BDs  bicykle a batožina'], obsad: 0.5, ...vozen({ n: 6, seed: 45, farba: 0x2f6a5a, zaves: 0x2f6a5a }) };
export const lezadlovy = { id: 'LE', nazov: 'Ležadlový vozeň', napis: ['2', 'Bc  ležadlový vozeň'], obsad: 0, lozka: 0.6, ...vozen({ druh: 'lez', pas: NOC, seed: 57, zaves: 0x2f4a78, kob: 0x33445c }) };
export const lozkovy = { id: 'WL', nazov: 'Lôžkový vozeň', napis: ['', 'WLAB  lôžkový vozeň'], obsad: 0, lozka: 0.55, ...vozen({ druh: 'loz', drevo: 0x9a6b3e, pas: NOC, seed: 69, zaves: 0x5a3a5e, kob: 0x3a3350 }) };
export const kombi = { id: 'AB', nazov: 'Kupéový vozeň 1. a 2. triedy', napis: ['1/2', 'AB  1. a 2. trieda, kupé'], obsad: 0.5, ...vozen({ pol: 4, seed: 81, pas: [[0.96, 1.92, R], [1.92, 3.12, CR], [3.12, 3.2, 0xe8bd2c], [3.2, 3.34, R]] }) };
export const kupeNove = { id: 'BEE', nazov: 'Klimatizovaný kupéový vozeň 2. triedy', napis: ['2', 'Beer  klimatizovaný'], novy: true, obsad: 0.6, ...vozen({ novy: true, pas: NOVY, seed: 93, farba: 0x2a3f6a, drevo: 0xc3b9a4, zaves: 0x9a2028, kob: 0x3a4250, steny: 0xeceeec }) };
