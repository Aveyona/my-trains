// Nemecká: sivá zastávka s atikovými múrmi a krytým vchodom medzi kockami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nemecka = blok({
  nazov: 'Nemecká', p: [194168838, 488107523], os: [0.68110, -0.73219], podlazia: 1,
  obrys: [[8.3, 0.1], [9.1, 0.0], [9.1, 0.5], [15.9, 0.7], [15.6, 11.4], [3.0, 11.4], [3.0, 5.1], [0.0, 5.0], [0.2, 0.2]],
st: { OM: 0xb5aca0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x8a8276, DR: 0x57342a, KM: 0x9a5444 }, dl: 5, lampy: 0,
  D: [[3, 8, 0.2, 11.4, 4.4, 'p', { w: 2.9, ow: [1.4, 1.3], n: 1 }], [7.9, 13, 1.8, 11.3, 3.8, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 1 }], [12.9, 15.8, 0.6, 11.4, 4.4, 'p', { w: 2.9, ow: [1.4, 1.3], n: 1 }], [0, 3.1, 0.2, 5, 3.4, 'p', { w: 2.9, ow: [1.4, 1.3] }]], K: [[8, 12.9, 0, 1.9, 3.3, 'k', { l: 0x8a8276, c: 0x8a867d, pod: 0xb5ae9e, st: 0xb5aca0, zs: 0.5, k: 2.4, h: 0.45 }]], T: [['N', 5.5, 3.9, 0.2, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
