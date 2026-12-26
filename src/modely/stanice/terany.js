// Terany: svetlá prízemná stanica s valbovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const terany = blok({
  nazov: 'Terany', p: [189012701, 481784391], os: [-0.58799, 0.80886], podlazia: 1,
  obrys: [[0.0, -0.0], [18.6, 0.0], [18.7, 6.6], [13.4, 6.6], [13.4, 9.3], [7.0, 9.3], [7.0, 6.6], [0.0, 6.7]],
st: { OM: 0xe0d6b8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x74503f, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 18.7, 0, 9.3, 3.8, 'v', { r: 2.7, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[9.3, 5.1]] }]],  T: [['N', 11.8, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
