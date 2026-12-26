// Hačava: svetlá prízemná zastávka so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const hacava = blok({
  nazov: 'Hačava', p: [199531133, 486262081], os: [0.48404, 0.87505], podlazia: 1,
  obrys: [[0.0, 0.0], [16.2, -0.0], [16.2, 5.4], [0.0, 5.4]],
st: { OM: 0xe0d8c4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 16.2, 0, 5.4, 3.8, 's', { r: 1.6, w: 2.9, ow: [1.1, 1.5], k: [[8.1, 3.0]] }]],  T: [['N', 10.2, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
