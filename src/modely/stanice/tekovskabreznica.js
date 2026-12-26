// Tekovská Breznica: svetlá prízemná stanica s hnedou valbovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const tekovskabreznica = blok({
  nazov: 'Tekovská Breznica', p: [186043881, 483825483], os: [-0.38419, 0.92325], podlazia: 1,
  obrys: [[0.1, 0.0], [21.7, -0.0], [21.5, 10.3], [7.9, 10.2], [7.9, 8.5], [0.0, 8.4]],
st: { OM: 0xe2d6b4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 21.7, 0, 10.3, 3.8, 'v', { r: 3.0, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[7.2, 5.7], [14.5, 5.7]] }]],  T: [['N', 13.7, 3.15, 0, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
