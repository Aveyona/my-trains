// Tupá: žltkastá dlhá prízemná stanica s hnedou valbovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const tupa = blok({
  nazov: 'Tupá', p: [188945660, 481092378], os: [0.24856, 0.96862], podlazia: 1,
  obrys: [[29.1, 0.0], [29.1, 11.3], [-0.0, 11.3], [0.0, 0.0]],
st: { OM: 0xe0cc98, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 3.8,
  D: [[0, 29.1, 0, 11.3, 3.8, 'v', { r: 3.3, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[7.3, 6.2], [14.6, 6.2], [21.8, 6.2]] }]],  T: [['N', 18.3, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
