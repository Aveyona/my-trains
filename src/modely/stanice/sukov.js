// Sukov: svetlá malá čakáreň s plochou strechou a tehlovým soklom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const sukov = blok({
  nazov: 'Sukov', p: [218875079, 492045080], os: [-0.21940, -0.97564], podlazia: 1,
  obrys: [[0, 0], [6.5, 0], [6.5, 5], [0, 5]],
st: { OM: 0xd9cfb4, SOK: 0x9a5c48, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 6.5, 0, 5, 3.3, 'p', { w: 2.9, ow: [1.1, 1.5], dv: 3 }]],  T: [['N', 3.2, 2.9, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
