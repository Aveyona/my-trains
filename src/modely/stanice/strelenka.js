// Strelenka: svetlá prízemná stanica so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, miesto a rozmery sú odhad.
import { blok } from './bloky.js';

export const strelenka = blok({
  nazov: 'Strelenka', p: [181436698, 491836560], os: [-0.86621, 0.49968], podlazia: 1,
  obrys: [[0, 0], [12, 0], [12, 7], [0, 7]],
st: { OM: 0xe2d8c0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a4a3c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 12, 0, 7, 3.8, 's', { r: 2.0, w: 2.9, ow: [1.1, 1.5], k: [[6.0, 3.9]] }]],  T: [['N', 7.6, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
