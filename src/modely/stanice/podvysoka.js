// Podvysoká: svetlá prízemná stanica s hnedou sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const podvysoka = blok({
  nazov: 'Podvysoká', p: [186712611, 494137532], os: [-0.81767, 0.57569], podlazia: 1,
  obrys: [[0.0, 7.8], [0.0, 0.0], [16.0, 0.0], [15.9, 7.9]],
st: { OM: 0xe2dac4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 16.0, 0, 7.9, 3.8, 's', { r: 2.3, w: 2.9, ow: [1.1, 1.5], k: [[8.0, 4.3]] }]],  T: [['N', 10.1, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
