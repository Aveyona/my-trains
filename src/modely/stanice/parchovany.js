// Parchovany: ošúchaná sivobiela prízemná stanica so širokou stanovou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const parchovany = blok({
  nazov: 'Parchovany', p: [216974699, 487492310], os: [0.04258, -0.99909], podlazia: 1,
  obrys: [[27.3, 1.2], [27.4, 12.2], [19.6, 12.3], [5.4, 12.3], [0.0, 12.3], [-0.0, 1.2], [9.1, 1.2], [9.0, 0.0], [13.4, -0.0], [13.5, 1.2]],
st: { OM: 0xcfccc2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b5f58, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 27.4, 1.2, 12.3, 4, 'v', { r: 3.6, pe: 0.7, w: 2.9, ow: [1.1, 1.5], dv: 3, k: [[9, 6], [18, 6]] }], [9, 13.5, 0, 1.3, 3.3, 'p', { w: 2.9, ow: [1.4, 1.3] }]], T: [['N', 18, 3.4, 1.2, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
