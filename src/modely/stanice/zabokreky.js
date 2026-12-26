// Žabokreky nad Nitrou: biela stanica s plochou strechou: poschodový blok a nízka hala s veľkým prístreškom na stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zabokreky = blok({
  nazov: 'Žabokreky nad Nitrou', p: [182996316, 486176507], os: [-0.88782, 0.46018], podlazia: 2,
  obrys: [[0.0, 0.2], [3.1, 0.2], [4.0, 0.2], [12.8, 0.2], [12.8, 0.8], [19.8, 0.8], [19.8, 0.0], [26.6, 0.0], [26.6, 0.7], [31.3, 0.7], [31.3, 9.8], [26.5, 9.8], [26.5, 10.5], [20.0, 10.5], [20.0, 9.8], [12.5, 9.8], [4.0, 9.8], [3.3, 9.8], [0.0, 9.8]],
st: { OM: 0xe6e4dc, SOK: 0xa8a294, vs: 0.5, RAM: 0x6b655c, LEM: 0xb5b0a4, DR: 0x57443a }, dl: 5.6,
  D: [[19.8, 31.3, 0.4, 10.2, 7.2, 'p', { n: 2, w: 3, ow: [1.3, 1.5], k: [[23, 5]] }], [0, 19.9, 0.5, 9.8, 3.9, 'p', { w: 3, ow: [1.6, 1.6] }]], K: [[-1.5, 19.8, -4.8, 0.6, 3.7, 'k', { l: 0x6b4438, c: 0x8a867d, pod: 0x9a8a78, st: 0x6b4438, zs: -4.2, k: 4, h: 0.5 }]], T: [['N', 9, 4.5, -4.7, 7, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
