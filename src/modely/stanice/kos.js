// Koš: biela prízemná stanica s hnedou strechou s vikiermi a rohovou prístavbou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kos = blok({
  nazov: 'Koš', p: [185741834, 487485996], os: [0.66793, -0.74422], podlazia: 1,
  obrys: [[11.6, -0.0], [18.7, 0.2], [18.4, 12.1], [-0.0, 12.1], [0.3, 3.3], [11.4, 3.3]],
st: { OM: 0xe6e5e0, SOK: 0x6b3f36, vs: 0.8, RAM: 0x6b3a30, KR: 0x634438, LEM: 0x57302a, DR: 0x57302a, KM: 0x9a5444 }, dl: 5,
  D: [[0.2, 18.5, 3.3, 12.1, 4.1, 'v', { r: 3.4, pe: 0.8, w: 3, ow: [1.2, 1.6], k: [[8, 7], [10, 7], [13, 7]] }], [11.4, 18.6, 0, 6, 4.1, 'v', { r: 2.2, pe: 0.8, w: 2.8, ow: [1.2, 1.6] }]], T: [['N', 15, 3.4, -0.1, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['V', 5, 3.4, 18.6, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
