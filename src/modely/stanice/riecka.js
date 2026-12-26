// Riečka: malá béžová zastávka s hnedou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const riecka = blok({
  nazov: 'Riečka', p: [203344297, 483370273], os: [0.07703, 0.99703], podlazia: 1,
  obrys: [[0, 0], [9, 0], [9, 6], [0, 6]],
st: { OM: 0xd3c4a4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6f625a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 9, 0, 6, 3.8, 's', { r: 1.7, w: 2.9, ow: [1.1, 1.5], k: [[4.5, 3.3]] }]],  T: [['N', 5.7, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
