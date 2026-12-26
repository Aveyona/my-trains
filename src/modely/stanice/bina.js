// Bíňa: krémová poschodová stanica so štítom ku koľaji.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const bina = blok({
  nazov: 'Bíňa', p: [186352517, 479200189], os: [0.29012, -0.95699], podlazia: 2,
  obrys: [[0, 0], [10, 0], [10, 12], [0, 12]],
st: { OM: 0xdccaa0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b4a40, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 10, 0, 12, 6, 'q', { r: 2.9, w: 2.9, ow: [1.1, 1.6], n: 2, k: [[5.4, 6.6]] }]],  T: [['N', 5.0, 3.7, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
