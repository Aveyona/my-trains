// Gortva: malá okrová zastávka so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const gortva = blok({
  nazov: 'Gortva', p: [200268748, 483009368], os: [-0.96497, -0.26237], podlazia: 1,
  obrys: [[-0.0, -0.0], [6.0, 0.1], [5.8, 9.1], [0.0, 9.1]],
st: { OM: 0xdcc290, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 2.0, lampy: 0,
  D: [[0, 6.0, 0, 9.1, 3.8, 's', { r: 2.6, w: 2.9, ow: [1.1, 1.5], k: [[3.0, 5.0]], dv: 2 }]],  T: [['N', 3.0, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
