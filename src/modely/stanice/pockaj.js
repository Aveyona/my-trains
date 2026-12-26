// Počkaj: biela nízka stanica s hnedou strechou a krídlami po stranách.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pockaj = blok({
  nazov: 'Počkaj', p: [209388748, 486940770], os: [-0.99442, -0.10550], podlazia: 1,
  obrys: [[15.8, 6.6], [15.8, 6.4], [5.3, 6.4], [5.3, 6.6], [-0.0, 6.5], [0.1, -0.0], [5.4, 0.1], [5.4, 0.3], [15.9, 0.3], [15.9, 0.0], [21.1, 0.1], [21.1, 6.5]],
st: { OM: 0xe2e2de, SOK: 0x8a857e, vs: 0.6, RAM: 0x57443a, KR: 0x7a5e52, LEM: 0x57382c, DR: 0x57342a, KM: 0xa86a54 }, dl: 4,
  D: [[0, 5.4, 0, 6.5, 3.4, 'q', { r: 1.8, w: 2.6, ow: [1.1, 1.3], dv: 0 }], [15.8, 21.1, 0, 6.5, 3.4, 'q', { r: 1.8, w: 2.6, ow: [1.1, 1.3], dv: 0 }], [5.3, 15.9, 0.3, 6.4, 3.4, 's', { r: 1.9, w: 2.7, ow: [1.1, 1.3], k: [[10, 4]] }]], T: [['V', 3.25, 3.1, 21.1, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['N', 10.6, 2.95, 0.3, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
