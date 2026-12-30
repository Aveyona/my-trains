// Veľké Bielice: biela stanica so stredným poschodovým štítom na oboch stranách a tmavou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vbielice = blok({
  nazov: 'Veľké Bielice', p: [183498201, 486248049], os: [-0.99832, 0.05789], podlazia: 2,
  obrys: [[-0.0, 0.7], [4.8, 0.7], [4.8, 0.0], [11.3, 0.0], [11.3, 0.6], [16.0, 0.6], [16.1, 9.7], [11.3, 9.7], [11.3, 10.4], [4.8, 10.4], [4.8, 9.7], [0.0, 9.7]],
st: { OM: 0xeceae4, SOK: 0x8a7a70, vs: 0.6, RAM: 0x57382c, KR: 0x5a4c46, LEM: 0x3f2f2a, DR: 0x4a302a, KM: 0xb5aca0 }, dl: 1.6,
  D: [[0, 16.1, 0.7, 9.7, 5.7, 's', { r: 2.4, n: 1, w: 2.7, ow: [1.1, 1.6], k: [[2.5, 5], [13.5, 5]] }]], Q: [[4.8, 11.3, 'N', 6.7, 2.3, 5, { n: 2, m: 3 }], [4.8, 11.3, 'S', 6.7, 2.3, 5, { n: 2, m: 3 }]], T: [['N', 8.05, 4.1, -0.05, 2.8]],
});
