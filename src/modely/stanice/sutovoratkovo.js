// Šútovo-Ratkovo: svetlá prízemná stanica so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const sutovoratkovo = blok({
  nazov: 'Šútovo-Ratkovo', p: [190907759, 491431047], os: [-0.26541, 0.96414], podlazia: 1,
  obrys: [[17.9, 0.0], [17.9, 8.9], [0.0, 8.9], [-0.0, -0.0]],
st: { OM: 0xe2dac4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a4a3c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 17.9, 0, 8.9, 3.8, 's', { r: 2.6, w: 2.9, ow: [1.1, 1.5], k: [[8.9, 4.9]] }]],  T: [['N', 11.3, 3.15, 0, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
