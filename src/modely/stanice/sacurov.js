// Sačurov: ošúchaná sivá stanica so sedlovou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const sacurov = blok({
  nazov: 'Sačurov', p: [217035044, 488211926], os: [0.06967, 0.99757], podlazia: 1,
  obrys: [[0, 0], [13, 0], [13, 7], [0, 7]],
st: { OM: 0xb8b2a6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57504c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 13, 0, 7, 3.8, 's', { r: 2.0, w: 2.9, ow: [1.1, 1.5], k: [[6.5, 3.9]] }]],  T: [['N', 8.2, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
