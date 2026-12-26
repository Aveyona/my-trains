// Domaníky: malá krémová zastávka so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, miesto a rozmery sú odhad.
import { blok } from './bloky.js';

export const domaniky = blok({
  nazov: 'Domaníky', p: [189924447, 482635661], os: [0.57857, -0.81564], podlazia: 1,
  obrys: [[0, 0], [8, 0], [8, 5.5], [0, 5.5]],
st: { OM: 0xe0d2a8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 8, 0, 5.5, 3.8, 's', { r: 1.6, w: 2.9, ow: [1.1, 1.5], k: [[4.0, 3.0]], dv: 3 }]],  T: [['N', 5.0, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
