// Kalonda: krémová prízemná zastávka s hnedou strechou, štítom a zaobleným podlubím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kalonda = blok({
  nazov: 'Kalonda', p: [196598461, 482585747], os: [0.62823, -0.77802], podlazia: 1,
  obrys: [[2.2, 1.0], [8.4, 1.0], [8.4, 0.0], [18.1, 0.0], [18.2, 8.7], [14.0, 8.7], [14.0, 6.9], [8.1, 6.9], [8.1, 8.2], [0.0, 8.2], [0.0, 3.8], [2.2, 3.8]],
st: { OM: 0xe2d2ae, SOK: 0x8a7a64, vs: 0.6, RAM: 0x57342a, KR: 0x8e5240, LEM: 0x57302a, DR: 0x57302a, KM: 0x9a5444 }, dl: 3,
  D: [[8.4, 18.2, 0, 8.7, 4, 'q', { r: 2.5, w: 2.8, ow: [1.1, 1.5] }], [2.2, 8.5, 1, 8.2, 3.7, 's', { r: 2.1, w: 2.6, k: [[5, 4.5]] }], [0, 2.3, 3.8, 8.2, 3, 'p', { w: 2.6, dv: 0 }]], T: [['N', 13.3, 3.85, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const u of [3.8, 6.6]) { S.b.rod([u, F + 2, 0.97], [u, F + 2, 0.9], 1, 0x3f332c, 18).box(u, F + 1, 0.94, 2, 2, 0.06, 0x3f332c); } },
});
