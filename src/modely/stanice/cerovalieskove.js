// Cerová-Lieskové: svetlá prízemná stanica so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const cerovalieskove = blok({
  nazov: 'Cerová-Lieskové', p: [174033901, 485966081], os: [0.29299, 0.95611], podlazia: 1,
  obrys: [[0.0, 7.6], [0.0, 1.8], [2.2, 1.9], [2.2, -0.0], [6.1, 0.0], [6.1, 1.7], [7.2, 1.7], [7.2, 3.5], [9.6, 3.5], [9.6, 7.6]],
st: { OM: 0xe4d8b4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x84503e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 9.6, 0, 7.6, 3.8, 's', { r: 2.2, w: 2.9, ow: [1.1, 1.5], k: [[4.8, 4.2]] }]],  T: [['N', 6.0, 3.15, 0, 3.0, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
