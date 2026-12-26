// Svrčinovec zastávka: biela prízemná zastávka so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const svrcinovecz = blok({
  nazov: 'Svrčinovec zastávka', p: [187885249, 494821300], os: [-0.08357, -0.99650], podlazia: 1,
  obrys: [[18.2, -0.0], [3.1, 0.0], [3.1, 1.6], [-0.0, 1.6], [0.0, 9.1], [18.2, 9.1]],
st: { OM: 0xe6e2d8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a4a3c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 3.0, lampy: 0,
  D: [[0, 18.2, 0, 9.1, 3.8, 's', { r: 2.6, w: 2.9, ow: [1.1, 1.5], k: [[9.1, 5.0]] }]],  T: [['N', 11.5, 3.15, 0, 3.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
