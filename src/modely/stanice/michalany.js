// Michaľany: dlhá krémová stanica: dve poschodové budovy so sivozelenou strechou a medzi nimi nízka krytá hala.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const michalany = blok({
  nazov: 'Michaľany', p: [216261051, 485217213], os: [0.46904, 0.88318], podlazia: 2,
  obrys: [[26.6, 0.5], [76.9, 0.0], [76.8, 14.8], [0.0, 14.8], [-0.0, 3.6], [4.8, 3.5], [9.2, 3.5], [15.9, 3.4], [15.9, 2.8], [16.4, 2.4], [17.1, 2.4], [17.6, 2.6], [17.8, 3.4], [26.4, 3.3]],
st: { OM: 0xdedbbf, SOK: 0x7a7a6c, vs: 0.6, RAM: 0x57504a, KR: 0x57635a, LEM: 0x3a4a42, DR: 0x57443a, KM: 0x9a5444 }, dl: 0.9,
  D: [[0, 26.4, 3.4, 14.8, 7.2, 's', { r: 2.6, n: 2, w: 3.1, ow: [1.2, 1.6], k: [[8, 9], [19, 9]] }], [26.3, 60, 2.6, 14.8, 4.4, 'p', { w: 3, ow: [1.6, 1.7] }], [60, 76.9, 0.2, 14.8, 7.2, 's', { r: 2.8, n: 2, w: 3, ow: [1.2, 1.6], k: [[68, 8]] }]], K: [[26.4, 60, 0.1, 2.7, 3.6, 'k', { l: 0x3a4a42, c: 0x7a7a70, pod: 0xb5b0a0, st: 0x57504a, zs: 0.6, k: 5, h: 0.5 }]], T: [['N', 5, 4.05, 3.4, 3.4], ['Z', 9, 4.05, 0, 3.4], ['N', 43, 4, 0.05, 3.4]],
});
