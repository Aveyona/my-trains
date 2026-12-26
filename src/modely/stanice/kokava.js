// Kokava nad Rimavicou: krémová poschodová stanica s oranžovou strechou a veľkým stredným štítom ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kokava = blok({
  nazov: 'Kokava nad Rimavicou', p: [198417189, 485669421], os: [-0.29863, -0.95437], podlazia: 2,
  obrys: [[24.0, 0.0], [23.4, 13.7], [0.0, 13.5], [0.3, 0.0]],
st: { OM: 0xe2d4b0, SOK: 0x8a7e6c, vs: 0.6, RAM: 0x7a4438, KR: 0xb0603e, LEM: 0x57382c, DR: 0x8a4038, KM: 0x8a5a4c }, dl: 1.8,
  D: [[0, 23.8, 0.8, 13.5, 6.6, 's', { r: 4, pr: 0.6, n: 2, w: 3.2, ow: [1.2, 1.5], k: [[4, 7], [20, 7]] }]], Q: [[6.6, 17, 'N', 6.8, 4, 7, { n: 2, m: 3 }], [6.6, 17, 'S', 6.8, 4, 7, { n: 2, m: 3 }]], T: [['N', 11.8, 4.05, 0.05, 4.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
