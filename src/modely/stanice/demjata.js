// Demjata: biela prízemná stanica s hnedou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const demjata = blok({
  nazov: 'Demjata', p: [213128351, 490997954], os: [0.20325, -0.97913], podlazia: 1,
  obrys: [[0.1, 5.8], [-0.0, 0.3], [11.0, 0.0], [11.1, 5.8]],
st: { OM: 0xe4e0d4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 11.1, 0, 5.8, 3.8, 's', { r: 1.7, w: 2.9, ow: [1.1, 1.5], k: [[5.5, 3.2]] }]],  T: [['N', 7.0, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
