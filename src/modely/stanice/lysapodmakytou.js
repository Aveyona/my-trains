// Lysá pod Makytou: svetlá prízemná stanica s valbovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const lysapodmakytou = blok({
  nazov: 'Lysá pod Makytou', p: [181960749, 491953046], os: [0.96712, -0.25431], podlazia: 1,
  obrys: [[15.9, 2.3], [32.8, 2.8], [32.5, 12.3], [1.4, 12.3], [2.0, 3.6], [-0.0, 3.5], [0.2, -0.0], [16.0, 0.2]],
st: { OM: 0xe2d8c0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a4a3c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 1.8,
  D: [[0, 32.8, 0, 12.3, 3.8, 'v', { r: 3.4, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[8.2, 6.8], [16.4, 6.8], [24.6, 6.8]] }]],  T: [['N', 20.7, 3.15, 0, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
