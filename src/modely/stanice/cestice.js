// Cestice: biela prízemná zastávka s plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cestice = blok({
  nazov: 'Cestice', p: [210981709, 485864712], os: [-0.99999, 0.00471], podlazia: 1,
  skryte: [[52.4, -17.5], [32.7, -1.8]],
  obrys: [[16.9, 12.1], [7.3, 12.2], [7.3, 12.0], [4.0, 12.0], [3.9, 5.3], [0.0, 5.3], [-0.0, 0.0], [11.8, 0.0], [16.9, 0.0]],
st: { OM: 0xe6e2d4, SOK: 0x8a867c, RAM: 0x57504a, LEM: 0xb5b0a2, KM: 0xc9c2b0 }, dl: 2.5,
  D: [[0, 16.9, 0, 5.3, 3.7, 'p', { w: 3, ow: [1.5, 1.3] }], [4, 16.9, 5.3, 12.1, 3.7, 'p', { w: 3, ow: [1.5, 1.3], k: [[13, 9]] }]], T: [['Z', 2.7, 3, 0, 3], ['V', 6, 3, 16.9, 3]],
});
