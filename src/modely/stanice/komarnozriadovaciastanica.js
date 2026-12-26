// Komárno zriaďovacia stanica: poschodové stavadlo s plochou strechou a veľkými oknami.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, miesto a rozmery sú odhad.
import { blok } from './bloky.js';

export const komarnozriadovaciastanica = blok({
  nazov: 'Komárno zriaďovacia stanica', p: [181734023, 477857261], os: [0.55849, -0.82951], podlazia: 2,
  obrys: [[0, 0], [9, 0], [9, 6], [0, 6]],
st: { OM: 0xcfc6b0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 9, 0, 6, 6.6, 'p', { w: 2.9, ow: [1.1, 1.6], n: 2 }]],  T: [['N', 5.7, 3.7, 0, 5.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
