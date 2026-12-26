// Valaliky terminál: moderný presklený terminál so svetlým oblúkom strechy.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, miesto a rozmery sú odhad.
import { blok } from './bloky.js';

export const valalikyterminal = blok({
  nazov: 'Valaliky terminál', p: [212945494, 486327716], os: [-0.29920, -0.95419], podlazia: 1,
  skryte: [[26.2, -16.8]],
  obrys: [[0, 0], [24, 0], [24, 7], [0, 7]],
st: { OM: 0xb8c6cc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57636b, KR: 0x57443a, LEM: 0xe0e3e2, DR: 0x3f4a52, KM: 0x9a5444 }, dl: 4,
  D: [[0, 24, 0, 7, 4.2, 'p', { sk: 'N', w: 3, ow: [1.4, 1.6], lh: 0.8, dv: 3 }]],  T: [['N', 15.1, 4.35, 0, 3.4]],
});
