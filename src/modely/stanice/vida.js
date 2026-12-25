// Veľká Ida: krémová prízemná stanica s plochou strechou, vyšším stredom a tehlovou časťou s komínom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vida = blok({
  nazov: 'Veľká Ida', p: [211719281, 485914165], os: [-0.78439, 0.62027], podlazia: 1,
  skryte: [[9.9, -40.3]],
  obrys: [[19.4, 13.8], [7.8, 14.4], [7.5, 11.8], [4.1, 11.8], [0.0, 11.8], [0.1, -0.0], [49.9, 0.0], [50.3, 11.6], [19.5, 11.4]],
st: { OM: 0xe6d9b4, SOK: 0x8a7f6c, RAM: 0x57483c, LEM: 0xc9bc9a, DR: 0x57392e, KM: 0x7a4438 }, dl: 8,
  D: [[0, 50, 0, 11.7, 4, 'p', { ow: [1.8, 1.6], w: 3.3 }], [22, 36, 1, 10.7, 5.6, 'p', { n: 1, w: 3.2, ow: [1.8, 1.6], dv: 0 }], [7.6, 19.4, 11.7, 14, 3.8, 'p', { c: 0x9a5040, k: [[11, 13]] }]], T: [['N', 29, 4.9, 1, 5], ['V', 5.8, 3.2, 50, 3.6]],
});
