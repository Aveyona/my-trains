// Mokrá Lúka: ružová prízemná zastávka s oranžovou valbovou strechou a krytým vchodom na rohu.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const mokraluka = blok({
  nazov: 'Mokrá Lúka', p: [201479779, 486712032], os: [-0.95858, -0.28483], podlazia: 1,
  obrys: [[15.5, 8.3], [0.1, 8.3], [0.0, -0.0], [10.1, 0.0], [10.1, 0.6], [9.6, 0.5], [9.6, 1.8], [15.4, 1.8]],
st: { OM: 0xe0b4a8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0xa85a40, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 15.5, 0.6, 8.3, 3.9, 'v', { r: 2.7, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[8, 4]] }]], K: [[9.6, 15.5, -0.6, 0.7, 3.1, 'p', { c: 0xa85a40, st: 0x57302a, k: 2.8, dy: 0.4 }]], T: [['N', 4, 3.25, 0.6, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
