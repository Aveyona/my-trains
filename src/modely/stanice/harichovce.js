// Harichovce: sivobiela prízemná stanica so sivohnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const harichovce = blok({
  nazov: 'Harichovce', p: [205810957, 489594429], os: [-0.62057, -0.78415], podlazia: 1,
  obrys: [[13.8, 7.7], [13.8, 8.8], [10.7, 8.8], [10.7, 7.7], [7.3, 7.7], [7.3, 6.7], [0.1, 6.7], [-0.0, 1.0], [7.3, 1.1], [7.3, 0.0], [18.6, -0.0], [18.8, 7.7]],
st: { OM: 0xcfcdc6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x746258, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[7.3, 18.7, 0, 7.7, 4, 's', { r: 2.4, w: 2.9, ow: [1.1, 1.5] }], [0, 7.4, 1, 6.7, 3.6, 's', { r: 1.9, w: 2.9, ow: [1.1, 1.5] }], [10.7, 13.8, 7.6, 8.8, 2.8, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 0 }]], T: [['N', 13, 3.4, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
