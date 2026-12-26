// Pozba: žltá prízemná stanica s hnedou strechou a dlhou krytou čakárňou na stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pozba = blok({
  nazov: 'Pozba', p: [183876190, 481152518], os: [0.91843, -0.39559], podlazia: 1,
  obrys: [[26.2, 16.7], [2.2, 16.7], [0.0, 0.0], [17.4, 0.3], [17.6, 9.6], [26.0, 9.2]],
st: { OM: 0xe9d69c, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b5048, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 17.4, 0, 16.7, 4.2, 'v', { r: 3.8, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[8, 8]] }], [17.3, 32.2, 2.6, 9.4, 3.6, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 3 }]], K: [[17.4, 32.2, 0.2, 2.7, 3.4, 'k', { l: 0x6b4a3a, c: 0x8a867d, pod: 0xb5ae9e, st: 0x57443a, zs: 0.7, k: 3.6, h: 0.45 }]], T: [['N', 9, 3.55, 0, 2]],
});
