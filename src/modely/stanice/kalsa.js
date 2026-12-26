// Kalša: sivožltá poschodová stanica so stupňovitým štítom a dlhým nízkym krídlom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kalsa = blok({
  nazov: 'Kalša', p: [215331138, 486160071], os: [0.90459, 0.42629], podlazia: 2,
  obrys: [[8.8, 12.3], [8.8, 13.2], [5.6, 13.2], [5.6, 12.0], [-0.0, 12.0], [0.0, 1.9], [7.4, 1.9], [7.4, 0.0], [15.6, 0.0], [15.6, 2.2], [38.1, 2.2], [38.1, 6.2], [29.9, 6.2], [29.9, 12.6], [17.1, 12.6], [17.1, 12.2]],
st: { OM: 0xcfc6a6, SOK: 0x8a8470, vs: 0.6, RAM: 0x6b5a4a, KR: 0x6b645e, LEM: 0x4a3f38, DR: 0x57443a, KM: 0x9a5444 }, dl: 5,
  D: [[0, 17.1, 2, 12.3, 7, 's', { r: 3.9, n: 2, w: 2.9, ow: [1.1, 1.6], k: [[4, 8]] }], [17, 38.1, 2.2, 12.6, 3.8, 'p', { w: 3, ow: [1.4, 1.6], lh: 0.4 }]], Q: [[7.4, 15.6, 'N', 7.2, 3.3, 6, { n: 2, m: 2 }]], T: [['N', 11.5, 4.05, 1.2, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const [a, b, h] of [[7.3, 8.8, 8], [14.2, 15.7, 8], [8.7, 9.9, 9.4], [13.1, 14.3, 9.4], [9.8, 13.2, 10.9]]) kv(a, b, 7, h, 0.9, 1.25, 0xcfc6a6); },
});
