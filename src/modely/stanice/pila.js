// Píla: malý krémový prízemný domček s plochou strechou a pásom okien.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pila = blok({
  nazov: 'Píla', p: [195146261, 484824272], os: [0.23517, 0.97195], podlazia: 1,
  obrys: [[0.0, 6.3], [0.0, 3.0], [0.0, 0.0], [10.5, 0.0], [10.5, 6.3]],
st: { OM: 0xe0cfa4, SOK: 0x8a7f6c, vs: 0.6, RAM: 0xe6e0d0, LEM: 0x8a7a62, DR: 0x57443a }, dl: 1.6, lampy: 0,
  D: [[0, 10.5, 0, 6.3, 3.6, 'p', { w: 2.4, ow: [1.6, 1.3] }]], T: [['N', 5.25, 3.3, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
