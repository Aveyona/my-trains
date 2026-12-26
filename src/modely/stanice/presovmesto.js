// Prešov mesto: sivá trojpodlažná stanica s plochou strechou a dlhým krytým nástupišťom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const presovmesto = blok({
  nazov: 'Prešov mesto', p: [212343822, 489941527], os: [-0.42847, -0.90356], podlazia: 2,
  skryte: [[165.0, -75.6], [104.8, -12.5]],
  obrys: [[0, 0], [38, 0], [38, 8], [0, 8]],
st: { OM: 0xa3a098, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 12.2, 0, 8, 6.6, 'p', { w: 2.9, ow: [1.1, 1.6], n: 2 }], [12.1, 38, 1.0, 8, 3.7, 'p', { w: 2.9, ow: [1.2, 1.3], dv: 3 }]],  T: [['N', 7.7, 3.7, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
