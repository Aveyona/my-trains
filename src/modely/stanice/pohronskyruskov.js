// Pohronský Ruskov: svetlá prízemná stanica s hnedou valbovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const pohronskyruskov = blok({
  nazov: 'Pohronský Ruskov', p: [186487707, 479751820], os: [0.08740, -0.99617], podlazia: 1,
  obrys: [[0.1, 8.0], [0.0, 0.0], [18.5, 0.0], [18.6, 7.7]],
st: { OM: 0xddd2b4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x74503f, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 18.6, 0, 8.0, 3.8, 'v', { r: 2.3, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[6.2, 4.4], [12.4, 4.4]] }]],  T: [['N', 11.7, 3.15, 0, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
