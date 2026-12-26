// Veľká Ves: krémová stanica s hnedou strechou, štítom a dvoma komínmi.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const velkaves = blok({
  nazov: 'Veľká Ves', p: [196868384, 483808782], os: [0.55655, -0.83082], podlazia: 1,
  obrys: [[0, 0], [17, 0], [17, 7.5], [0, 7.5]],
st: { OM: 0xe2d8bc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x74503f, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 17, 0, 7.5, 3.8, 's', { r: 2.2, w: 2.9, ow: [1.1, 1.5], k: [[5.7, 4.1], [11.3, 4.1]] }]],  T: [['N', 10.7, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
