// Kamanová: krémová prízemná stanica s hnedou strechou a názvom v štíte.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kamanova = blok({
  nazov: 'Kamanová', p: [180954127, 484663109], os: [0.07564, -0.99714], podlazia: 1,
  obrys: [[0.0, 6.6], [0.0, -0.0], [15.4, 0.0], [15.3, 6.7]],
st: { OM: 0xe2d6b6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a6658, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 15.4, 0, 6.7, 4, 's', { r: 2.4, w: 2.9, ow: [1.1, 1.5], k: [[6, 3.4], [10, 3.4]] }]], T: [['N', 11, 3.35, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['V', 3.35, 3.9, 15.4, 2.2]],
});
