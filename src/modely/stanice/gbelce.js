// Gbelce: krémový poschodový dom s oranžovou stanovou strechou a nízke krídlo s verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const gbelce = blok({
  nazov: 'Gbelce', p: [185072386, 478495833], os: [-0.80362, -0.59514], podlazia: 2,
  obrys: [[-0.0, 1.5], [4.2, 1.5], [4.3, 0.4], [30.9, 0.1], [38.1, 0.0], [38.3, 9.5], [31.7, 9.5], [0.2, 9.5]],
st: { OM: 0xefe8d6, SOK: 0x9a7a68, vs: 0.8, RAM: 0x6b4a3c, KR: 0xc06a44, LEM: 0x7a4030, KM: 0x9a5444 }, dl: 9.8,
  D: [[0, 12.5, 0.4, 9.5, 7.2, 'v', { r: 3.2, w: 2.6, k: [[4, 5], [9, 5]] }], [12.5, 38.2, 2.8, 9.5, 3.9, 's', { r: 2.4, w: 2.9, k: [[28, 5]] }]], K: [[12.6, 38.2, 0.2, 2.9, 3.1, 'p', { c: 0xc06a44, st: 0x6b4a3c, k: 3.8, dy: 0.7 }]], T: [['N', 6.2, 4.45, 0.4, 4], ['N', 25, 2.95, 0.2, 4]],
});
