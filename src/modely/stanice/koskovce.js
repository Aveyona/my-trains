// Koškovce: biela prízemná stanica s oranžovočervenou strechou, krytým podstienkom a názvom nad ním.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const koskovce = blok({
  nazov: 'Koškovce', p: [219548757, 490512356], os: [0.29803, -0.95456], podlazia: 1,
  skryte: [[-87.4, 242.3]],
  obrys: [[34.2, 12.5], [0.0, 12.5], [0.1, 1.1], [18.8, 1.2], [18.8, 0.0], [24.2, 0.0], [24.2, 1.2], [34.3, 1.2]],
st: { OM: 0xe9e8e4, SOK: 0x8a5a4a, vs: 0.6, RAM: 0x7a4a3a, KR: 0xa2503c, LEM: 0x57342a, DR: 0x57342a, KM: 0xc9c4ba }, dl: 5,
  D: [[0, 34.2, 1.2, 12.5, 4.2, 'v', { r: 3.4, pe: 0.8, w: 3.2, ow: [1.4, 1.7], k: [[26, 7]] }]], K: [[7, 25, -1.6, 1.3, 3.5, 'p', { c: 0xa2503c, st: 0xd9d4ca, k: 3, dy: 0.4 }]], T: [['N', 16, 3.35, -1.7, 4.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
