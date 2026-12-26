// Pastovce: krémová stanica so stredným poschodovým štítom, sivou strechou a prízemnými krídlami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pastovce = blok({
  nazov: 'Pastovce', p: [187495345, 479718164], os: [0.31899, -0.94776], podlazia: 2,
  obrys: [[15.6, 0.6], [15.7, 9.9], [11.2, 9.9], [11.2, 10.6], [4.6, 10.6], [4.5, 9.9], [0.0, 9.9], [-0.0, 0.6], [4.5, 0.6], [4.5, -0.0], [11.2, 0.0], [11.3, 0.6]],
st: { OM: 0xe2dabf, SOK: 0x8a8474, vs: 0.6, RAM: 0x7a3a34, KR: 0x8a9094, LEM: 0x57443a, DR: 0x7a302c, KM: 0xb5a898 }, dl: 5,
  D: [[0, 15.7, 0.6, 9.9, 4.8, 's', { r: 2.7, n: 1, w: 2.8, ow: [1, 1.8], k: [[3, 5], [13, 5]] }]], Q: [[4.5, 11.2, 'N', 6.7, 2.3, 5, { n: 2, m: 3 }], [4.6, 11.2, 'S', 6.7, 2.3, 5, { n: 2, m: 3 }]], T: [['N', 7.85, 4.15, -0.15, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
