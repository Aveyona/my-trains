// Nižný Skálnik: krémová prízemná stanica so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const niznyskalnik = blok({
  nazov: 'Nižný Skálnik', p: [199676727, 484530891], os: [-0.42271, -0.90627], podlazia: 1,
  obrys: [[0.0, 0.0], [7.7, 0.0], [7.7, 9.6], [0.0, 9.6]],
st: { OM: 0xdfd2ac, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 2.6, lampy: 0,
  D: [[0, 7.7, 0, 9.6, 3.8, 's', { r: 2.8, w: 2.9, ow: [1.1, 1.5], k: [[3.9, 5.3]], dv: 3 }]],  T: [['N', 3.9, 3.15, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
