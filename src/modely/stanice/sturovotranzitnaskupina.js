// Štúrovo tranzitná skupina: trojpodlažné stavadlo s plochou strechou a výhľadom na koľajisko.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, miesto a rozmery sú odhad.
import { blok } from './bloky.js';

export const sturovotranzitnaskupina = blok({
  nazov: 'Štúrovo tranzitná skupina', p: [186504717, 478014540], os: [-0.95412, -0.29942], podlazia: 3,
  obrys: [[0, 0], [9, 0], [9, 7], [0, 7]],
st: { OM: 0xcfc9b8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 9, 0, 7, 9.8, 'p', { w: 2.9, ow: [1.1, 1.6], n: 3 }]],  T: [['N', 5.7, 3.7, 0, 5.0, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
