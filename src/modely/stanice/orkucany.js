// Orkucany: svetlá prízemná zastávka so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const orkucany = blok({
  nazov: 'Orkucany', p: [211091327, 490876057], os: [0.50047, 0.86575], podlazia: 1,
  obrys: [[0.0, 10.2], [0.1, 0.0], [10.8, 0.0], [10.7, 9.9], [5.6, 9.9], [5.5, 12.4], [0.3, 12.4], [0.4, 10.3]],
st: { OM: 0xe0d8c4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 10.8, 0, 12.4, 3.8, 's', { r: 3.4, w: 2.9, ow: [1.1, 1.5], k: [[5.4, 6.8]] }]],  T: [['N', 6.8, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
