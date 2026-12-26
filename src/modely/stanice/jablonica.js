// Jablonica: sivobéžová poschodová stanica so štítom ku koľaji, nízkou prístavbou a dlhým žltým domom s červenou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const jablonica = blok({
  nazov: 'Jablonica', p: [174098983, 486064058], os: [-0.95406, -0.29961], podlazia: 2,
  obrys: [[0.0, 10.9], [0.2, 0.0], [13.7, 0.0], [13.9, 8.1], [12.9, 8.1], [12.9, 11.1]],
st: { OM: 0xd2cabb, SOK: 0x8a8278, vs: 0.7, RAM: 0x6b3a30, KR: 0x7e4438, LEM: 0x3f4a42, DR: 0x57342a, KM: 0x9a3a30 }, dl: 3.4, dlx: [-13, 47],
  D: [[0.1, 9, 0, 11, 6.9, 'q', { r: 3.2, n: 2, w: 2.8, ow: [1.1, 1.6], k: [[1.4, 5]] }], [8.9, 13.8, 0.1, 9, 6.8, 's', { r: 2.7, n: 2, w: 2.6, ow: [1.1, 1.6] }], [-12, 0.2, 0, 10.9, 3.4, 'p', { w: 3, c: 0xe0ddd4 }], [19.2, 45.5, 0, 9.1, 3.7, 's', { r: 2.3, w: 3.2, c: 0xe0ac48, kr: 0xa03c34, k: [[26, 4], [38, 4]] }]], T: [['N', 4.6, 4.05, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['N', 40, 3.15, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); kv(0.1, 13.8, 3.5, 3.66, -0.05, 0, 0xe6e2d8); },
});
