// Hronský Beňadik: biela poschodová stanica so štítom, okrúhlym okienkom a hnedou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const hronskybenadik = blok({
  nazov: 'Hronský Beňadik', p: [185615209, 483444464], os: [-0.64389, 0.76512], podlazia: 2,
  obrys: [[0, 0], [10, 0], [10, 12], [0, 12]],
st: { OM: 0xe6e2da, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b4a42, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 10, 0, 12, 6.2, 'q', { r: 2.9, w: 2.9, ow: [1.1, 1.6], n: 2, k: [[5.4, 6.6]] }]],  T: [['N', 5.0, 3.7, 0, 3.0, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [12, 1]]) S.b.rod([5.0, F + 7.4, z + s * 0.02], [5.0, F + 7.4, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
