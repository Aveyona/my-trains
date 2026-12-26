// Petrovce nad Laborcom: žltkastá stanica so stanovou strechou a verandou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const petrovcenadlaborcom = blok({
  nazov: 'Petrovce nad Laborcom', p: [218598878, 487981997], os: [-0.47568, -0.87962], podlazia: 1,
  obrys: [[0, 0], [11, 0], [11, 8], [0, 8]],
st: { OM: 0xe2d29c, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 11, 1.7, 8, 3.8, 'v', { r: 1.8, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[5.5, 5.2]] }]], K: [[2.2, 7.7, -0.1, 1.8, 3.0, 'p', { c: 0x7a5444, st: 0x57443a, k: 2.8, dy: 0.45 }]], T: [['N', 5.0, 2.95, -0.05, 4.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
