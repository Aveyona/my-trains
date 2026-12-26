// Borša: sivá moderná stanica s dlhou plochou strechou a krytým nástupišťom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const borsa = blok({
  nazov: 'Borša', p: [217061124, 483937263], os: [0.98662, -0.16303], podlazia: 1,
  obrys: [[0, 0], [30, 0], [30, 9], [0, 9]],
st: { OM: 0xb8b8b0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0xa8a8a2, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 30, 1.7, 9, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]], K: [[0, 30, -0.1, 1.8, 3.0, 'p', { c: 0x57504a, st: 0x8a8a84, k: 2.8, dy: 0.45 }]], T: [['N', 15.0, 2.95, -0.05, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
