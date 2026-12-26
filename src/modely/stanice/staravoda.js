// Stará Voda: tmavá drevená stanica s plochou strechou a bielym názvom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const staravoda = blok({
  nazov: 'Stará Voda', p: [206708312, 488125065], os: [-0.66285, -0.74875], podlazia: 1,
  obrys: [[0, 0], [13, 0], [13, 6.5], [0, 6.5]],
st: { OM: 0x5f3f34, SOK: 0x57504a, vs: 0.6, RAM: 0xc9c2b4, KR: 0x57443a, LEM: 0x2f2a28, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 13, 0, 6.5, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 8.2, 3.4, 0, 2.0, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
