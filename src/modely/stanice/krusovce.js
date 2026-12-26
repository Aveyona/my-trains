// Krušovce: biela prízemná zastávka so sivou strechou a krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const krusovce = blok({
  nazov: 'Krušovce', p: [182019455, 485828610], os: [-0.99820, 0.05991], podlazia: 1,
  obrys: [[14.9, 0.0], [14.9, 7.9], [10.7, 7.9], [10.7, 5.8], [-0.0, 5.8], [0.0, 0.0]],
st: { OM: 0xe6e2d6, SOK: 0x9a6a54, vs: 0.6, RAM: 0x57443a, KR: 0x857a6e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 14.9, 0, 6.4, 3.8, 's', { r: 2.2, w: 2.9, ow: [1.1, 1.5], k: [[5, 3], [10, 3]] }]], T: [['N', 8, 3.2, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
