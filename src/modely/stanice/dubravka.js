// Dúbravka: biela malá zastávka s plochou strechou, červenými dverami a červeným lemom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const dubravka = blok({
  nazov: 'Dúbravka', p: [218906612, 486401211], os: [-0.99831, 0.05812], podlazia: 1,
  obrys: [[0, 0], [6, 0], [6, 5], [0, 5]],
st: { OM: 0xeceae6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x8a3a34, DR: 0x9a302c, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 6, 0, 5, 3.2, 'p', { w: 2.9, ow: [1.1, 1.5], dv: 2 }]],  T: [['N', 3.0, 2.8, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
