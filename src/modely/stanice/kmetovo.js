// Kmeťovo: tehlová zastávka s plochou strechou, presklenou čakárňou a veľkým modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kmetovo = blok({
  nazov: 'Kmeťovo', p: [182766831, 481681266], os: [0.23213, -0.97268], podlazia: 1,
  obrys: [[0.0, 0.0], [9.0, 0.0], [9.0, 6.1], [0.0, 6.1]],
st: { OM: 0xc0705a, SOK: 0x8a8278, vs: 0.3, RAM: 0x4a6a94, LEM: 0x8a94a0, DR: 0x57443a }, dl: 2.2, lampy: 0,
  D: [[0, 4.4, 0.6, 6.1, 3, 'p', { w: 3, ow: [1, 0.9], dv: 0, pe: 0.1 }], [4.4, 9, 5.7, 6.1, 3, 'p', { bez: 'NSZV', dv: 0, pe: 0 }]], K: [[-0.2, 9.2, 0, 6.2, 3, 'k', { l: 0x3a6aa0, c: 0x8a867d, pod: 0xb5b0a4, st: 0xc0705a, zs: 0.6, k: 4.4, h: 0.7, rs: 0.18 }]], T: [['N', 4.5, 3.3, -0.05, 3, undefined, { h: 0.6 }]],
});
