// Michalovce: moderná budova s presklenou oblúkovou halou k mestu, bielymi krídlami a dlhým sivým prestrešením s bielou tabuľou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const michalovce = blok({
  nazov: 'Michalovce', p: [218990816, 487505856], os: [-0.47151, -0.88186], podlazia: 2,
  skryte: [[48.5, 115.9], [2.9, 80.3], [103.6, 51.7], [128.9, 85.1], [88.1, -28.7]],
  obrys: [[75.7, 33.0], [70.8, 33.0], [70.9, 35.5], [59.7, 35.6], [59.7, 33.0], [56.1, 33.0], [53.2, 33.0], [43.8, 33.2], [43.6, 15.6], [0.2, 15.4], [-0.0, 1.8], [21.7, 1.7], [21.7, -0.0], [27.9, 0.1], [28.0, 1.8], [43.9, 1.9], [43.8, 2.3], [47.3, 2.3], [105.1, 2.3], [105.2, 15.0], [90.9, 15.0], [90.9, 26.3], [101.3, 26.2], [101.3, 29.7], [94.2, 29.9], [92.1, 33.9], [89.9, 35.9], [88.0, 37.1], [85.4, 37.8], [82.8, 37.7], [79.3, 36.5], [79.2, 33.0]],
st: { OM: 0xe6e6e2, SOK: 0x8d8f90, RAM: 0x5f86a8, KR: 0x8fa3ae, LEM: 0x6f7a80, DR: 0x4a6f95 }, dl: 11.5,
  D: [[43.7, 59.2, 2.3, 33, 7.4, 'p', { ow: [1.9, 1.7] }], [71.4, 91, 2.3, 33, 7.4, 'p', { ow: [1.9, 1.7] }], [59.2, 71.4, 2.3, 35.6, 7.8, 'o', { r: 4.2, sk: 'S', w: 2 }], [0, 43.7, 1.8, 15.5, 4.3, 'p', { ow: [2, 1.8] }], [91, 105.2, 2.3, 15, 4.3, 'p'], [91, 101.3, 15, 28, 4.3, 'p']],
  K: [[0, 105, -8, 1.8, 4.1, 'k', { l: 0x6f7a80, pod: 0x8a8f90, st: 0x7a8286, zs: -5, k: 7.4, h: 0.6, rs: 0.18 }]], T: [['N', 60, 5.4, -7.8, 7, undefined, { bg: '#f2f2ee', fg: '#2549a0', h: 1.3 }], ['S', 65.3, 8.4, 35.6, 7]],
  e: (S, { F }) => { for (const r of [4.9, 3.3, 1.7]) { let p = null; for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12, q = [65.3 + Math.cos(a) * r, F + 7.7 + Math.sin(a) * r * 0.72, 36.08]; if (p) S.b.rod(p, q, 0.07, 0xd9dcda, 4); p = q; } } },
});
