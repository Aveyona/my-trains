// Podhorany: svetlá prízemná stanica s hnedou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const podhorany = blok({
  nazov: 'Podhorany', p: [181159956, 483719573], os: [-0.87180, 0.48987], podlazia: 1,
  obrys: [[5.3, 10.4], [5.2, 8.6], [0.2, 8.5], [-0.0, 2.7], [5.4, 2.9], [5.3, -0.0], [12.6, -0.0], [12.7, 10.5]],
st: { OM: 0xe0d4b0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 12.7, 0, 10.5, 3.8, 's', { r: 3.0, w: 2.9, ow: [1.1, 1.5], k: [[6.3, 5.8]] }]],  T: [['N', 8.0, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
