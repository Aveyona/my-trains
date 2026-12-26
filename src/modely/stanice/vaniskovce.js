// Vaniškovce: svetlá prízemná stanica s valbovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const vaniskovce = blok({
  nazov: 'Vaniškovce', p: [212902753, 491650600], os: [-0.53598, -0.84423], podlazia: 1,
  obrys: [[0.2, 0.0], [20.2, 0.0], [19.6, 10.2], [13.0, 9.9], [13.0, 8.9], [0.0, 8.4]],
st: { OM: 0xe2d8bc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 20.2, 0, 10.2, 3.8, 'v', { r: 3.0, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[10.1, 5.6]] }]],  T: [['N', 12.7, 3.15, 0, 2.0, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
