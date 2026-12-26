// Hajnáčka: okrová prízemná stanica s červenohnedou valbovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const hajnacka = blok({
  nazov: 'Hajnáčka', p: [199320847, 482350143], os: [0.88827, 0.45932], podlazia: 1,
  obrys: [[0.0, 0.0], [29.2, 0.0], [29.1, 10.3], [-0.0, 10.3]],
st: { OM: 0xdcbc84, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x84503e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 29.2, 0, 10.3, 3.8, 'v', { r: 3.0, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[7.3, 5.7], [14.6, 5.7], [21.9, 5.7]] }]],  T: [['N', 18.4, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
