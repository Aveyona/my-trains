// Krpeľany: biela nízka stanica s plochou strechou a zapusteným vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const krpelany = blok({
  nazov: 'Krpeľany', p: [190835457, 491265270], os: [-0.68619, 0.72743], podlazia: 1,
  obrys: [[23.0, 10.5], [14.2, 10.5], [14.2, 11.7], [6.8, 11.7], [6.8, 8.9], [1.2, 8.9], [1.2, 3.9], [0.0, 3.9], [0.0, 0.0], [23.0, 0.0]],
st: { OM: 0xdfe0dc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0xa8a8a2, DR: 0x57342a, KM: 0x9a5444 }, dl: 5, lampy: 0,
  D: [[0, 23, 0, 9.8, 3.8, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 3 }], [6.8, 14.2, 9.7, 11.7, 3.2, 'p', { w: 2.9, ow: [1.4, 1.3] }]], K: [[9, 17, -1.4, 0.1, 3.1, 'k', { l: 0x9a9a94, c: 0x8a867d, pod: 0xb5ae9e, st: 0xdfe0dc, zs: -0.8999999999999999, k: 3.8, h: 0.45 }]], T: [['N', 14, 3.4, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
