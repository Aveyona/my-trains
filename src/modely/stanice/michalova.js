// Michalová: malá biela zastávka s plochou strechou a otvorenou čakárňou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const michalova = blok({
  nazov: 'Michalová', p: [197767171, 487654893], os: [0.96252, 0.27121], podlazia: 1,
  obrys: [[0.0, 2.0], [9.6, 2.1], [9.6, 0.1], [13.6, -0.0], [13.6, 7.0], [0.1, 7.0]],
st: { OM: 0xe2e3e2, SOK: 0x8f9290, vs: 0.5, RAM: 0x57504a, LEM: 0xb5b8b6, DR: 0x57443a }, dl: 5, lampy: 0,
  D: [[0, 9.6, 2, 7, 3.3, 'p', { w: 3, ow: [1.3, 1.2], dv: 2, pe: 0.2 }], [9.5, 13.6, 0, 7, 3.3, 'p', { w: 3.4, ow: [1.4, 1.2], dv: 0, pe: 0.2 }]], K: [[0, 9.6, 0, 2.1, 3.2, 'k', { l: 0xb5b8b6, c: 0x8a867d, pod: 0xd0d0cc, st: 0xe2e3e2, zs: 0.4, k: 3, h: 0.4, rs: 0.18 }]], T: [['N', 7, 3.35, -0.05, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
