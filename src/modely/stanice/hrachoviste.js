// Hrachovište: svetloružová prízemná stanica s veľkou hnedou valbovou strechou s vikierom a krytým rohom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hrachoviste = blok({
  nazov: 'Hrachovište', p: [177269327, 487180261], os: [0.92801, 0.37254], podlazia: 1,
  obrys: [[0.0, 0.0], [22.3, 0.0], [22.3, 9.7], [-0.0, 9.6]],
st: { OM: 0xe0cfc6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x745246, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 22.3, 0, 9.7, 4, 'v', { r: 3.6, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[7, 5], [15, 5]] }]], K: [[14, 22.3, -1.3, 0.1, 3.1, 'p', { c: 0x745246, st: 0x57302a, k: 2.7, dy: 0.4 }]], T: [['N', 10, 3.4, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
