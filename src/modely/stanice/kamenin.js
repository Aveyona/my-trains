// Kamenín: krémová prízemná stanica s hnedou valbovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const kamenin = blok({
  nazov: 'Kamenín', p: [186422124, 478887023], os: [-0.29663, 0.95499], podlazia: 1,
  obrys: [[28.7, 7.6], [28.7, -0.0], [0.0, 0.0], [0.0, 7.6]],
st: { OM: 0xe2d4ac, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x74503f, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 28.7, 0, 7.6, 3.8, 'v', { r: 2.2, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[9.6, 4.2], [19.1, 4.2]] }]],  T: [['N', 18.1, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
