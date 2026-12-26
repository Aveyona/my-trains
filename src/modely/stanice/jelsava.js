// Jelšava: svetlá prízemná stanica s hnedou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const jelsava = blok({
  nazov: 'Jelšava', p: [202425048, 486233367], os: [-0.93879, -0.34450], podlazia: 1,
  obrys: [[9.4, 0.0], [13.1, 0.0], [13.2, 2.2], [16.8, 2.1], [16.9, 7.3], [0.0, 7.3], [0.0, 5.8], [3.0, 5.8], [2.9, 0.1]],
st: { OM: 0xded6c0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 16.9, 0, 7.3, 3.8, 's', { r: 2.1, w: 2.9, ow: [1.1, 1.5], k: [[8.4, 4.0]] }]],  T: [['N', 10.6, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
