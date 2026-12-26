// Veľké Kapušany: biela stanica s plochou strechou: poschodový blok s modrým názvom, prístrešok dookola a nízke krídlo.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vkapusany = blok({
  nazov: 'Veľké Kapušany', p: [220855822, 485546475], os: [0.95832, 0.28570], podlazia: 2,
  obrys: [[22.9, 10.8], [12.0, 11.0], [12.0, 12.2], [9.0, 12.3], [8.9, 11.2], [4.4, 11.2], [4.3, 4.4], [3.5, 4.5], [3.7, 11.3], [0.2, 11.3], [0.0, 4.3], [2.7, 4.2], [3.3, 4.2], [3.2, 0.0], [12.6, 0.0], [12.6, 1.4], [16.3, 1.4], [16.4, 5.2], [22.3, 4.9], [22.2, 2.2], [22.7, 2.1]],
st: { OM: 0xdedacf, SOK: 0x8f8a80, vs: 0.5, RAM: 0x6b5a4c, LEM: 0xb5afa2, DR: 0x57342a, KM: 0xb0705a }, dl: 4.6,
  D: [[2.7, 22.7, -1.2, 11, 7, 'p', { n: 2, w: 3.2, ow: [1.6, 1.4], lh: 0.4, k: [[4, 8]] }], [-12.5, 2.8, -1.1, 11.3, 4.4, 'p', { w: 3.2, ow: [1.8, 1.6], lh: 0.5 }]], K: [[2.7, 22.9, -3, -1.1, 3.3, 'k', { l: 0x7a4438, c: 0x8a867d, pod: 0xb5b0a4, st: 0x6b655c, zs: -2.6, k: 5, h: 0.4 }]], T: [['N', 13, 7.0, -1.55, 5.4, undefined, { bg: '#dedacf', fg: '#2a5aa0', h: 0.8 }]],
});
