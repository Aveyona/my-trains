// Malé Straciny: svetlá prízemná stanica s plochou strechou medzi stromami.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const malestraciny = blok({
  nazov: 'Malé Straciny', p: [193980571, 482065349], os: [0.82170, 0.56992], podlazia: 1,
  obrys: [[-0.0, 10.0], [0.0, 0.0], [31.6, 0.0], [31.6, 10.0]],
st: { OM: 0xd9d3c2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 31.6, 0, 10.0, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 19.9, 3.4, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
