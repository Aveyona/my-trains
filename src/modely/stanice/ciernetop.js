// Čierne nad Topľou: sivobiela stanica s poschodovou budovou, hnedou strechou a dlhým krídlom so stĺpovým podstienkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ciernetop = blok({
  nazov: 'Čierne nad Topľou', p: [215696609, 489898159], os: [-0.33747, -0.94134], podlazia: 2,
  obrys: [[-0.0, 0.0], [33.9, 0.0], [34.1, 10.9], [23.7, 11.0], [23.7, 10.0], [0.1, 10.2]],
st: { OM: 0xd9d6cc, SOK: 0x8a857a, vs: 0.6, RAM: 0x7a5a4a, KR: 0x74483c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a4a3a }, dl: 4,
  D: [[23.7, 34, 0, 11, 7, 'q', { r: 3.1, n: 2, w: 2.9, ow: [1.2, 1.5], k: [[26, 8], [31, 8]] }], [6, 23.8, 2.6, 10.1, 4, 's', { r: 2.9, w: 3 }], [0, 6.1, 0, 10.1, 4, 'v', { r: 2.7, w: 2.8 }]], K: [[6, 23.7, 0, 2.7, 3.2, 'p', { c: 0x74483c, st: 0xc9c5ba, k: 3, dy: 0.8 }]], T: [['N', 28.9, 6.9, 0, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
