// Zlatná na Ostrove: biely poschodový dom so štítom ku koľaji, červenou strechou a nízkou čakárňou vedľa.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zlatna = blok({
  nazov: 'Zlatná na Ostrove', p: [179766946, 477749495], os: [0.99993, -0.01224], podlazia: 2,
  obrys: [[0.0, 4.3], [0.0, 9.8], [20.0, 9.8], [20.0, 2.5], [12.4, 2.5], [12.4, 0.0], [3.8, 0.0], [3.8, 4.3]],
st: { OM: 0xdcdad4, SOK: 0x6b655e, vs: 0.7, RAM: 0x57382c, KR: 0x7a4438, LEM: 0x57302a, DR: 0x57382c, KM: 0x8a5a4c }, dl: 5,
  D: [[3.8, 12.4, 0, 9.8, 6.8, 'q', { r: 3.3, n: 2, w: 2.8, ow: [1.4, 1.4], k: [[6, 7]] }], [12.4, 20, 2.5, 9.8, 3.4, 'p', { w: 2.6 }], [0, 3.8, 4.3, 9.8, 3, 'p', { w: 2.6, dv: 0 }]], T: [['N', 8.1, 4.05, 0, 5, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
