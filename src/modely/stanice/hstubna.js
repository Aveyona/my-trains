// Horná Štubňa: svetlá kamenná stanica s červenou strechou, poschodovou časťou so štítom a dlhým krídlom s drevenou strieškou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hstubna = blok({
  nazov: 'Horná Štubňa', p: [188814287, 487929835], os: [0.19624, 0.98056], podlazia: 2,
  obrys: [[0.0, -0.0], [45.2, 0.0], [45.2, 12.9], [27.1, 12.9], [27.1, 11.1], [10.8, 11.1], [10.8, 7.9], [0.0, 7.9]],
st: { OM: 0xd9d4c4, SOK: 0x8f897c, vs: 0.7, RAM: 0x6b3a30, KR: 0x8e3f3a, LEM: 0x6b2c2a, DR: 0x57738a, KM: 0x7a7468 }, dl: 4.4,
  D: [[30, 45.2, 0, 12.9, 6.8, 'v', { r: 4, pe: 0.9, n: 2, w: 3, ow: [1.1, 1.5], k: [[35, 7], [41, 7]] }], [0, 30.1, 1.6, 11, 3.9, 'v', { r: 3.7, h1: 0.1, pe: 1, w: 3.2, ow: [1.1, 1.5], k: [[7, 7]] }]], Q: [[34.5, 41, 'N', 6.8, 2.8, 5, { n: 2, m: 2 }]], K: [[12, 30, -1.6, 1.7, 3.1, 'p', { c: 0x8e3f3a, st: 0x943a38, k: 4.2, dy: 0.7 }]], T: [['N', 37.75, 4.05, -0.75, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
