// Jelšovce: žltá stanica s hnedou polvalbovou strechou a nízkou prístavbou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const jelsovce = blok({
  nazov: 'Jelšovce', p: [180527680, 483835952], os: [0.70786, -0.70635], podlazia: 1,
  obrys: [[-0.0, 0.0], [7.8, 0.0], [7.8, 4.8], [7.8, 11.2], [0.0, 11.2]],
st: { OM: 0xe6c878, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x74503f, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 7.8, 0, 11.2, 3.8, 'q', { r: 2.3, w: 2.9, ow: [1.1, 1.5], k: [[4.3, 6.2]], dv: 3 }]],  T: [['N', 3.9, 3.65, 0, 1.8]],
});
