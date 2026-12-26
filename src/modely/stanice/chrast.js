// Chrasť nad Hornádom: biela prízemná stanica s oranžovočervenou strechou a dreveným zádverím na boku.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const chrast = blok({
  nazov: 'Chrasť nad Hornádom', p: [207004429, 489257904], os: [-0.90341, 0.42877], podlazia: 1,
  obrys: [[9.8, 7.8], [9.8, 9.7], [4.6, 9.7], [4.6, 7.7], [0.0, 7.8], [0.0, 0.0], [14.9, 0.0], [14.9, 1.6], [16.7, 1.5], [16.7, 3.9], [14.9, 3.9], [15.0, 7.8]],
st: { OM: 0xe6e2da, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x7a3a30, KR: 0x9a5040, LEM: 0x57342a, DR: 0x7a3a30, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 15, 0, 7.8, 3.9, 'v', { r: 2.5, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[7, 4]] }], [4.6, 9.8, 7.7, 9.7, 2.8, 'p', { w: 2.9, ow: [1.4, 1.3] }]], K: [[14.9, 17, 0.4, 5, 3, 'k', { l: 0x57342a, c: 0x9a5040, pod: 0x7a5238, st: 0x57342a, zs: 0.7, k: 2, h: 0.3 }]], T: [['N', 4, 3.3, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
