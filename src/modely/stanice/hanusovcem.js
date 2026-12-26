// Hanušovce nad Topľou mesto: biela prízemná zastávka s hnedou stanovou strechou a krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hanusovcem = blok({
  nazov: 'Hanušovce nad Topľou mesto', p: [215049304, 490241703], os: [-0.91718, 0.39847], podlazia: 1,
  obrys: [[8.0, 11.5], [0.0, 11.5], [0.1, -0.0], [8.0, 0.1], [8.0, 3.0], [12.0, 3.1], [12.0, 8.1], [8.0, 8.1]],
st: { OM: 0xe6e4e0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x745a50, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 8, 1.8, 11.5, 4, 'v', { r: 2.7, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[4, 6]] }], [7.9, 12, 3, 8.1, 3.1, 'p', { w: 2.9, ow: [1.4, 1.3] }]], K: [[0, 8, 0, 1.9, 3.2, 'p', { c: 0x745a50, st: 0x7a4438, k: 2.5, dy: 0.4 }]], T: [['N', 4, 3.05, -0.05, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
