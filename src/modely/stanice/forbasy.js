// Forbasy: svetlosivá funkcionalistická stanica s plochými strechami, vyššou časťou a stĺpovým podlubím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const forbasy = blok({
  nazov: 'Forbasy', p: [206211735, 492959431], os: [-0.98509, 0.17202], podlazia: 2,
  obrys: [[34.5, 15.5], [0.0, 15.5], [-0.0, 5.0], [4.6, 5.0], [4.6, 0.0], [36.4, 0.0], [36.4, 11.0], [34.5, 11.0]],
st: { OM: 0xd3d7dc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0xa8adb4, DR: 0x57342a, KM: 0x4a4a4c }, dl: 5,
  D: [[20, 34.5, 2, 15.5, 6.9, 'p', { w: 2.9, ow: [1.4, 1.3], n: 2, lh: 0.35 }], [0, 20.1, 5, 15.5, 3.8, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 3, k: [[3, 9]] }], [24, 31, 5, 12, 8.6, 'p', { w: 2.9, ow: [1.4, 1.3], n: 3, lh: 0.3 }]], K: [[4.6, 20, 0, 5.1, 3.6, 'k', { l: 0x9aa0a8, c: 0x8a867d, pod: 0xb5ae9e, st: 0xd3d7dc, zs: 0.5, k: 3.8, h: 0.45 }]], T: [['N', 27, 4.05, 2, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
