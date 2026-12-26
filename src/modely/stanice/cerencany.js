// Čerenčany: svetlá prízemná stanica so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const cerencany = blok({
  nazov: 'Čerenčany', p: [199897281, 484121234], os: [0.30230, 0.95321], podlazia: 1,
  obrys: [[0.1, 7.0], [-0.0, -0.0], [16.4, 0.0], [16.6, 6.9], [15.2, 6.9], [15.3, 9.3], [4.2, 10.2], [4.1, 6.9]],
st: { OM: 0xe0d4b4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 16.6, 0, 10.2, 3.8, 's', { r: 3.0, w: 2.9, ow: [1.1, 1.5], k: [[8.3, 5.6]] }]],  T: [['N', 10.5, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
