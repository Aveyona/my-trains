// Vranovské Dlhé: sivobiela prízemná stanica so sivou stanovou strechou, dvoma komínmi a verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vdlhe = blok({
  nazov: 'Vranovské Dlhé', p: [217052939, 488694904], os: [-0.65552, -0.75518], podlazia: 1,
  obrys: [[8.2, 3.0], [13.5, 3.2], [13.4, 9.0], [8.0, 9.0], [8.2, 11.5], [0.0, 11.5], [0.2, 0.1], [8.2, 0.0]],
st: { OM: 0xd9d8d2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x625c58, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 8.2, 0, 11.5, 5.8, 'v', { r: 1.2, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[3, 5], [5.5, 5]] }], [8, 13.4, 4.4, 9, 3.7, 'v', { r: 1.7, pe: 0.7, w: 2.9, ow: [1.1, 1.5] }]], K: [[8.2, 13.4, 2.8, 4.5, 3, 'p', { c: 0x625c58, st: 0xd9d8d2, k: 2.5, dy: 0.4 }]], T: [['N', 4.1, 3.35, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
