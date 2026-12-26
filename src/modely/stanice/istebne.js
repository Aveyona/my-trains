// Istebné: svetlosivá prízemná zastávka s plechovou strechou a krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const istebne = blok({
  nazov: 'Istebné', p: [192282474, 492014188], os: [-0.99479, 0.10194], podlazia: 1,
  obrys: [[0.2, 5.9], [-0.0, 0.0], [12.9, 0.0], [13.1, 11.1], [6.9, 11.3], [6.7, 6.6], [0.2, 6.5]],
st: { OM: 0xcfcfca, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x9aa2a8, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[6.7, 13.1, 0, 11.2, 4, 'q', { r: 2.1, w: 2.8, ow: [1, 1.6], k: [[9, 6]] }], [0, 6.8, 0, 6.5, 3.7, 's', { r: 1.8, w: 2.9, ow: [1.1, 1.5] }]], T: [['N', 9.9, 3.75, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
