// Dobrá Niva zastávka: žltkastá prízemná stanica s hnedou valbovou strechou, vikierom a krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dnivaz = blok({
  nazov: 'Dobrá Niva zastávka', p: [191039760, 484711568], os: [-0.16961, 0.98551], podlazia: 1,
  obrys: [[0.0, 3.2], [5.5, 3.2], [5.5, 1.0], [5.5, -0.0], [10.6, 0.1], [10.7, 1.5], [21.0, 1.3], [21.2, 11.6], [16.0, 11.7], [16.0, 10.0], [6.1, 10.0], [6.1, 11.7], [0.1, 11.7]],
st: { OM: 0xe2cf9e, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57708a, KR: 0x6e5a50, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 2, lampy: 0,
  D: [[0, 21.2, 1.3, 11.6, 4.2, 'v', { r: 3.4, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[8, 6], [13, 6]] }]], Q: [[5.5, 10.6, 'N', 4.2, 2.2, 5, { n: 1, m: 1 }]], T: [['N', 8, 3.5, 0.5, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
