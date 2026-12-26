// Poprad-Tatry TEŽ: prevádzková budova depa s plochou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, miesto a rozmery sú odhad.
import { blok } from './bloky.js';

export const popradtatrytez = blok({
  nazov: 'Poprad-Tatry TEŽ', p: [202955013, 490606679], os: [0.11842, -0.99296], podlazia: 2,
  skryte: [[-66.9, -49.7], [-45.6, -18.1], [-88.9, -66.5], [-26.8, -11.4]],
  obrys: [[0, 0], [18, 0], [18, 8], [0, 8]],
st: { OM: 0xcfd0cc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 18, 0, 8, 6.6, 'p', { w: 2.9, ow: [1.1, 1.6], n: 2 }]],  T: [['N', 11.3, 3.7, 0, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
