// Trebišov ŠRT: biela nízka prevádzková budova s plochou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, miesto a rozmery sú odhad.
import { blok } from './bloky.js';

export const trebisovsrt = blok({
  nazov: 'Trebišov ŠRT', p: [217411694, 486436712], os: [-0.93516, 0.35424], podlazia: 1,
  obrys: [[0, 0], [12, 0], [12, 8], [0, 8]],
st: { OM: 0xe2dfd6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 12, 0, 8, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 7.6, 3.4, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
