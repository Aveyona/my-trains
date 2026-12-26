// Spišská Belá zastávka: tmavý drevený sklad so strmou sedlovou strechou na kamennom sokli.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const spisskabelaz = blok({
  nazov: 'Spišská Belá zastávka', p: [204717370, 491842448], os: [0.21457, -0.97671], podlazia: 1,
  obrys: [[0, 0], [7, 0], [7, 5.5], [0, 5.5]],
st: { OM: 0x5a4a3e, SOK: 0xa8a090, vs: 0.6, RAM: 0x463a30, KR: 0x6f6a64, LEM: 0x57342a, DR: 0x463a30, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 7, 0, 5.5, 3.4, 'q', { r: 2.2, w: 2.9, ow: [1.1, 1.5], dv: 3 }]],  T: [['N', 3.5, 3.25, 0, 4.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
