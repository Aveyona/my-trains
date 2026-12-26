// Martin-Sever: svetlá prízemná stanica s plochou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const martinsever = blok({
  nazov: 'Martin-Sever', p: [189270210, 490860937], os: [-0.99984, 0.01816], podlazia: 1,
  skryte: [[-38.8, -4.7], [20.7, 2.9]],
  obrys: [[23.9, 0.0], [23.9, 2.6], [23.9, 5.8], [0.0, 5.8], [0.0, 2.5], [0.0, 0.0]],
st: { OM: 0xd9d6cc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 23.9, 0, 5.8, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 15.1, 3.4, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
