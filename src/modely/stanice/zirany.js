// Žirany: žltá prízemná stanica s hnedou valbovou strechou a tmavou drevenou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zirany = blok({
  nazov: 'Žirany', p: [181694869, 483825951], os: [0.95605, 0.29319], podlazia: 1,
  obrys: [[-0.0, 2.3], [7.4, 2.2], [7.6, 0.0], [16.5, 0.3], [16.6, 10.7], [8.2, 10.7], [8.0, 8.6], [0.0, 8.6]],
st: { OM: 0xe2cd8c, SOK: 0x8a7a66, vs: 0.6, RAM: 0xe0dccf, KR: 0x704e44, LEM: 0x57302a, DR: 0x4a2c28, KM: 0x9a5444 }, dl: 5,
  D: [[7.4, 16.6, 0.2, 10.7, 4.2, 'v', { r: 2.7, pe: 0.9, w: 3, ow: [1.3, 1.5], k: [[10, 5], [13.5, 5]] }], [0, 7.5, 2.2, 8.6, 3.6, 's', { r: 1.8, w: 2.6, c: 0x5a3c34, cs: 0x5a3c34 }]], T: [['N', 12, 3.45, 0.2, 1.9, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const z of [0.14, 10.7]) kv(7.4, 16.6, 3.85, 4.1, z, z + 0.06, 0x8a4438); },
});
