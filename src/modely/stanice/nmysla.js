// Nižná Myšľa: biela prízemná stanica s hnedou strechou s vikiermi a nižším krídlom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nmysla = blok({
  nazov: 'Nižná Myšľa', p: [213714938, 486293357], os: [0.43196, 0.90189], podlazia: 1,
  obrys: [[20.0, 12.7], [7.2, 12.6], [7.3, 7.7], [-0.0, 7.7], [0.3, 0.0], [20.2, -0.0]],
st: { OM: 0xe6e2d8, SOK: 0x8a8076, vs: 0.6, RAM: 0x6b4438, KR: 0x74554a, LEM: 0x57382c, DR: 0x57342a, KM: 0x9a5444 }, dl: 5,
  D: [[7.2, 20.1, 0, 12.6, 4.2, 's', { r: 3.8, pr: 0.5, w: 3, ow: [1.2, 1.6], k: [[13, 6]] }], [0, 7.3, 0.2, 7.7, 3.6, 'p', { w: 2.8, ow: [1.3, 1.3] }]], T: [['N', 13.6, 3.55, 0, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
