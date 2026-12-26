// Štrba OŽ: biela horská budova s hnedou sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const strbaoz = blok({
  nazov: 'Štrba OŽ', p: [200668008, 490839160], os: [-0.94438, -0.32886], podlazia: 1,
  obrys: [[0.0, 9.4], [0.0, 0.0], [6.8, -0.0], [6.8, 9.4]],
st: { OM: 0xe9e6de, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x5f4640, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 6.8, 0, 9.4, 3.8, 's', { r: 2.7, w: 2.9, ow: [1.1, 1.5], k: [[3.4, 5.2]], dv: 3 }]],  T: [['N', 3.4, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
