// Šíd: okrová prízemná stanica s valbovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const sidx = blok({
  nazov: 'Šíd', p: [198772879, 482671227], os: [0.74166, 0.67078], podlazia: 1,
  obrys: [[0.0, 0.4], [5.8, 0.3], [5.8, 0.0], [11.9, -0.0], [11.9, 8.9], [5.7, 8.9], [5.7, 8.5], [0.0, 8.5]],
st: { OM: 0xdcc08c, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 11.9, 0, 8.9, 3.8, 'v', { r: 2.6, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[6.0, 4.9]] }]],  T: [['N', 7.5, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
