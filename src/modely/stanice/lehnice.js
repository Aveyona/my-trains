// Lehnice: žltkastá prízemná stanica s hnedou strechou pri priecestí.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const lehnice = blok({
  nazov: 'Lehnice', p: [174519339, 480317050], os: [0.91911, 0.39400], podlazia: 1,
  obrys: [[9.3, 0.0], [9.3, 11.3], [0.0, 11.3], [0.0, 0.0]],
st: { OM: 0xdcc48c, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x74503f, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 9.3, 0, 11.3, 3.8, 's', { r: 3.3, w: 2.9, ow: [1.1, 1.5], k: [[3.1, 6.2], [6.2, 6.2]] }]],  T: [['N', 5.9, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
