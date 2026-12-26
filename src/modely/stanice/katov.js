// Kátov: krémová prízemná stanica so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const katov = blok({
  nazov: 'Kátov', p: [171775690, 488282745], os: [0.95567, -0.29443], podlazia: 1,
  obrys: [[-0.0, 10.0], [0.0, 6.1], [0.7, 5.3], [3.6, 5.3], [3.6, 0.2], [12.3, 0.0], [12.4, 2.0], [19.6, 2.0], [19.6, 10.0]],
st: { OM: 0xe4d8b0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x84503e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 19.6, 0, 10.0, 3.8, 's', { r: 2.9, w: 2.9, ow: [1.1, 1.5], k: [[9.8, 5.5]] }]],  T: [['N', 12.3, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
