// Púchov zastávka: biela nízka zastávka s plochou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const puchovz = blok({
  nazov: 'Púchov zastávka', p: [183060824, 491164865], os: [-0.33316, 0.94287], podlazia: 1,
  obrys: [[0, 0], [11, 0], [11, 5], [0, 5]],
st: { OM: 0xe4e2dc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 11, 0, 5, 3.2, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 6.9, 2.8, 0, 3.0, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
