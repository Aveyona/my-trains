// Radvaň: biela prízemná stanica s ružovočervenou plechovou strechou a krytým vchodom na stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const radvan = blok({
  nazov: 'Radvaň', p: [191409937, 487164677], os: [-0.38752, -0.92186], podlazia: 1,
  skryte: [[137.5, -36.9], [-3.0, 56.3], [198.4, -77.7]],
  obrys: [[22.5, 6.8], [21.5, 6.8], [21.5, 12.0], [11.9, 12.0], [11.9, 6.5], [2.6, 6.5], [2.6, 5.0], [-0.0, 5.0], [0.0, 1.0], [2.6, 1.0], [2.6, 0.0], [19.2, 0.0], [22.5, 0.0]],
st: { OM: 0xeae7e0, SOK: 0xb0a8a0, vs: 0.6, RAM: 0x6b4a40, KR: 0xb0605a, LEM: 0x6b3a36, DR: 0x6b3f34, KM: 0x9a5a4a }, dl: 5.5,
  D: [[2.6, 16, 0, 6.6, 3.7, 's', { r: 2.8, w: 3, k: [[4, 4], [13, 4]] }], [16, 22.5, 2, 6.8, 3.7, 's', { r: 2.2, w: 2.8 }], [11.9, 21.5, 6.6, 12, 3.4, 'p'], [0, 2.6, 1, 5, 3, 'p', { w: 2 }]], K: [[16, 22.5, 0, 2.1, 3.2, 'p', { c: 0xb0605a, st: 0xd9d4ca, k: 3, dy: 0.5 }]], T: [['N', 19.2, 3.1, -0.05, 4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
