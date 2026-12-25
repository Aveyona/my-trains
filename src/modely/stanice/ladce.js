// Ladce: broskyňová budova s plochou strechou: poschodový stred a nízke krídla.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ladce = blok({
  nazov: 'Ladce', p: [182904577, 490345709], os: [-0.55294, 0.83322], podlazia: 2,
  skryte: [[172.2, -26.6], [223.8, -26.6], [156.1, -0.7]],
  obrys: [[20.3, 9.9], [15.8, 9.9], [15.7, 10.6], [9.1, 10.6], [9.1, 9.9], [0.1, 9.8], [0.0, 0.7], [9.1, 0.7], [9.1, 0.0], [15.8, -0.0], [15.8, 0.6], [20.3, 0.7]],
st: { OM: 0xe0b48f, SOK: 0xa8866c, RAM: 0x5a4238, LEM: 0x8a6a54, KM: 0xb5705a }, dl: 6,
  D: [[4.4, 15.7, 0, 10.6, 7.2, 'p', { w: 3.4, ow: [1.7, 1.6] }], [15.7, 20.3, 0.7, 9.9, 3.9, 'p', { k: [[18, 6]] }], [0, 4.4, 0.7, 9.8, 3.9, 'p']], T: [['N', 10, 4.4, 0, 3.6]],
});
