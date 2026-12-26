// Prakovce: krémová prízemná stanica s červenohnedou valbovou strechou a podstienkom na mohutných červených stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const prakovce = blok({
  nazov: 'Prakovce', p: [208860171, 488201411], os: [-0.54206, -0.84034], podlazia: 1,
  obrys: [[39.6, 5.0], [39.6, 8.1], [33.4, 8.1], [29.2, 8.3], [25.1, 8.3], [25.1, 10.6], [0.1, 10.6], [0.0, 0.1], [25.1, -0.0], [25.1, 5.2]],
st: { OM: 0xe0d4b2, SOK: 0x8f3a36, vs: 0.5, RAM: 0x57443a, KR: 0x7c4a40, LEM: 0x57302a, DR: 0x57302a, KM: 0xa86a54 }, dl: 4.4,
  D: [[0, 25.1, 2.6, 10.6, 4.2, 'v', { r: 2.7, pe: 0.7, w: 3, ow: [1.3, 1.6], k: [[8, 7], [17, 7]] }], [11, 25.1, 0, 2.8, 4, 'p', { w: 3, ow: [1.3, 1.6] }], [25, 39.6, 5.1, 8.2, 3, 'p', { w: 3, dv: 0 }]], K: [[-0.4, 11, -0.2, 2.8, 3.5, 'p', { c: 0x7c4a40, st: 0x9a3434, k: 3.4, dy: 0.7 }]], T: [['N', 18, 3.55, -0.05, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const x of [0.3, 3.7, 7.1, 10.4]) kv(x - 0.28, x + 0.28, 0, 3.4, 0, 0.55, 0x9a3434); },
});
