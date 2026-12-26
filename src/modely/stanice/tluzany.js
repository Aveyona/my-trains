// Tekovské Lužany: sivá poschodová stanica s plochou strechou, kvetinami v oknách a nízkou prístavbou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const tluzany = blok({
  nazov: 'Tekovské Lužany', p: [185632733, 481003619], os: [0.11240, 0.99366], podlazia: 2,
  obrys: [[0.0, 0.0], [16.4, -0.0], [16.4, 9.5], [0.0, 9.6]],
st: { OM: 0xbfb8ac, SOK: 0x8a857a, vs: 0.6, RAM: 0x6b7f94, LEM: 0x9a948a, DR: 0x57342a }, dl: 2.8,
  D: [[0, 16.4, 0, 9.5, 7, 'p', { n: 2, w: 3.1, ow: [1.5, 1.6], lh: 0.4 }], [-15.1, 0.1, 0.2, 9.5, 3.7, 'p', { w: 3, ow: [1.4, 1.4] }]], T: [['N', 7, 4.05, 0, 3.4]],
});
