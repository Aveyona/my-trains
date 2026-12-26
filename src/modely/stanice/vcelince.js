// Včelince: malá svetlá čakáreň s plochou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const vcelince = blok({
  nazov: 'Včelince', p: [203266126, 483907049], os: [0.01271, 0.99992], podlazia: 1,
  obrys: [[0, 0], [5, 0], [5, 3.5], [0, 3.5]],
st: { OM: 0xd3cdbc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 5, 0, 3.5, 2.9, 'p', { w: 2.9, ow: [1.1, 1.5], dv: 2 }]],  T: [['N', 2.5, 2.5, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
