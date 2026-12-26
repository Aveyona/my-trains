// Kľače: svetlá prízemná stanica so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const klace = blok({
  nazov: 'Kľače', p: [186442453, 491068052], os: [-0.00704, 0.99998], podlazia: 1,
  obrys: [[5.0, 0.0], [5.0, 4.6], [6.2, 4.6], [6.2, 7.9], [5.2, 7.9], [5.2, 14.9], [-0.0, 14.9], [0.0, 0.0]],
st: { OM: 0xe0d6bc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 6.2, 0, 14.9, 3.8, 's', { r: 3.4, w: 2.9, ow: [1.1, 1.5], k: [[3.1, 8.2]], dv: 2 }]],  T: [['N', 3.1, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
