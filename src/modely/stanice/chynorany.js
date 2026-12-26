// Chynorany: dlhá biela stanica s plochou strechou, krytým nástupišťom so stĺpmi a poschodovým blokom na konci.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const chynorany = blok({
  nazov: 'Chynorany', p: [182754238, 486082633], os: [-0.85242, 0.52285], podlazia: 2,
  obrys: [[-0.0, 7.4], [7.7, 7.4], [7.7, 5.6], [17.8, 5.6], [17.9, 0.0], [32.7, 0.0], [71.1, 0.0], [71.2, 9.3], [53.1, 9.4], [53.1, 12.9], [53.2, 16.6], [38.6, 16.7], [38.7, 19.0], [31.4, 19.0], [23.0, 19.1], [22.9, 16.8], [11.1, 16.9], [11.1, 18.6], [0.2, 18.7]],
st: { OM: 0xe9e8e2, SOK: 0x9a968c, vs: 0.5, RAM: 0x3f6a9a, LEM: 0x6f8fa8, DR: 0x57443a }, dl: 5,
  D: [[0, 22.9, 6.5, 18.2, 7.4, 'p', { n: 2, w: 3, ow: [1.5, 1.5], lh: 0.7 }], [17.9, 62, 3.4, 16.6, 4, 'p', { w: 3.2, ow: [1.8, 1.7], dv: 4 }], [61.9, 71.1, 0, 9.3, 4.2, 'p', { w: 3, ow: [1, 0.9], dv: 0, lh: 0.6 }]], K: [[17.9, 62, 0, 3.5, 3.6, 'k', { l: 0x6f8fa8, c: 0x8a867d, pod: 0xb5a88c, st: 0xc9b98f, zs: 0.6, k: 4.2, h: 0.5, rs: 0.16 }]], T: [['N', 58, 5, 0.1, 5.5]],
});
