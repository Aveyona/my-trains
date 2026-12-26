// Horný Pial: žlto-červená stanica so sedlovou strechou a modrým názvom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const hornypial = blok({
  nazov: 'Horný Pial', p: [184497887, 481596434], os: [-0.92844, -0.37149], podlazia: 1,
  obrys: [[0, 0], [15, 0], [15, 7], [0, 7]],
st: { OM: 0xe4c070, SOK: 0x9a4438, vs: 0.6, RAM: 0x8a3a34, KR: 0x5f504a, LEM: 0x57342a, DR: 0x8a3a34, KM: 0x9a5444 }, dl: 4,
  D: [[0, 15, 0, 7, 3.8, 's', { r: 2.0, w: 2.9, ow: [1.1, 1.5], k: [[5.0, 3.9], [10.0, 3.9]] }]],  T: [['N', 9.4, 3.15, 0, 2.0]],
});
