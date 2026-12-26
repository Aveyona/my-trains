// Bošany: krémová prízemná stanica so sivozelenou strechou a stredným štítom na oboch stranách.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bosany = blok({
  nazov: 'Bošany', p: [182419017, 485928180], os: [0.82076, -0.57127], podlazia: 1,
  obrys: [[0.0, 0.7], [9.0, 0.7], [9.0, 0.0], [15.6, 0.0], [15.6, 0.8], [20.4, 0.7], [20.4, 9.8], [15.6, 9.8], [15.5, 10.5], [8.9, 10.5], [8.9, 9.7], [0.2, 9.8]],
st: { OM: 0xeae0c8, SOK: 0x8a7a68, vs: 0.5, RAM: 0x57443a, KR: 0x57635e, LEM: 0x3f4a46, DR: 0x57342a, KM: 0x9a4a3a }, dl: 1.8,
  D: [[0, 20.4, 0.75, 9.8, 4.6, 's', { r: 2.7, w: 3.1, ow: [1.2, 1.8], k: [[4, 6], [7, 6], [18, 6]] }]], Q: [[9, 15.6, 'N', 5.2, 2.5, 5, { n: 1, m: 3 }], [8.9, 15.6, 'S', 5.2, 2.5, 5, { n: 1, m: 3 }]], T: [['N', 12.3, 4.2, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
