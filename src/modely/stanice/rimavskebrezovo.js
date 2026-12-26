// Rimavské Brezovo: okrová prízemná stanica so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const rimavskebrezovo = blok({
  nazov: 'Rimavské Brezovo', p: [199641839, 485399181], os: [-0.20419, 0.97893], podlazia: 1,
  obrys: [[4.0, 0.4], [4.0, 0.0], [11.2, 0.0], [11.0, 8.4], [0.0, 8.4], [0.0, 0.4]],
st: { OM: 0xd9bf8c, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x74503f, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 11.2, 0, 8.4, 3.8, 's', { r: 2.4, w: 2.9, ow: [1.1, 1.5], k: [[5.6, 4.6]] }]],  T: [['N', 7.1, 3.15, 0, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
