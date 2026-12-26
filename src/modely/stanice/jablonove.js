// Jablonové: biela nízka stanica s plochou strechou a stĺpovým podstienkom pred čakárňou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const jablonove = blok({
  nazov: 'Jablonové', p: [170886940, 483531709], os: [0.86738, -0.49765], podlazia: 1,
  obrys: [[22.1, 0.0], [22.1, 1.5], [24.7, 1.4], [24.7, 3.5], [34.5, 3.3], [34.5, 9.8], [22.1, 9.7], [22.1, 13.2], [0.0, 13.2], [0.0, 1.5], [14.5, 1.4], [14.5, 0.0]],
st: { OM: 0xe2dfd6, SOK: 0x9a948a, vs: 0.4, RAM: 0x57443a, LEM: 0xd0ccc0, DR: 0x57342a }, dl: 4.6,
  D: [[0, 22.1, 3.4, 13.2, 4, 'p', { w: 3, ow: [1.6, 1.4], lh: 0.5 }], [22, 34.5, 3.4, 9.8, 3.6, 'p', { w: 3, ow: [1.2, 1] }]], K: [[0, 22.1, 0.2, 3.5, 3.5, 'k', { l: 0xd0ccc0, c: 0x8a867d, pod: 0xc9c4b8, st: 0xd9d6cc, zs: 0.7, k: 4.3, h: 0.6, rs: 0.17 }]], T: [['N', 11, 3.75, 0.1, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
