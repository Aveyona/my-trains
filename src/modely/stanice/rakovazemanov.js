// Raková-Zemanov: biela prízemná zastávka so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const rakovazemanov = blok({
  nazov: 'Raková-Zemanov', p: [187514956, 494433747], os: [0.88119, 0.47276], podlazia: 1,
  skryte: [[-45.4, 49.2]],
  obrys: [[0.0, 0.0], [11.5, 0.0], [11.5, 8.0], [-0.0, 8.0]],
st: { OM: 0xe6e2d6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x74503f, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 11.5, 0, 8.0, 3.8, 's', { r: 2.3, w: 2.9, ow: [1.1, 1.5], k: [[5.8, 4.4]] }]],  T: [['N', 7.2, 3.15, 0, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
