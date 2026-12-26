// Zalaba: svetlá prízemná zastávka so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const zalaba = blok({
  nazov: 'Zalaba', p: [187002508, 479673919], os: [0.98806, 0.15406], podlazia: 1,
  obrys: [[0.0, 6.0], [0.0, -0.0], [15.6, -0.0], [15.6, 6.0]],
st: { OM: 0xe0d6bc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 15.6, 0, 6.0, 3.8, 's', { r: 1.7, w: 2.9, ow: [1.1, 1.5], k: [[7.8, 3.3]] }]],  T: [['N', 9.8, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
