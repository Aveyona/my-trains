// Tisovec: dve modrosivé poschodové budovy: štvorcová s valbovou strechou a dlhšia so sedlovou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const tisovec = blok({
  nazov: 'Tisovec', p: [199360805, 486905629], os: [-0.59512, -0.80364], podlazia: 2,
  obrys: [[0.9, 13.6], [0.8, 7.7], [0.1, 7.7], [0.0, 5.5], [0.9, 5.6], [0.9, -0.0], [15.5, -0.0], [15.5, 13.5], [9.7, 13.6], [9.6, 14.3], [6.8, 14.4], [6.7, 13.5]],
st: { OM: 0x8c9cb8, SOK: 0x6f6d68, vs: 0.9, RAM: 0x5a4238, KR: 0x7f7f80, LEM: 0x57575a, KM: 0x9a4a38 }, dl: 4.5,
  D: [[0.9, 15.5, 0, 13.5, 9.6, 'v', { r: 4.7, w: 2.6, k: [[8, 7]] }], [21.6, 45.4, -0.5, 7.6, 7.5, 's', { r: 1.9, w: 2.8, k: [[28, 3], [33, 4], [39, 3]] }], [15.5, 21.6, 0.4, 7, 3.4, 'p']],
  T: [['N', 8.2, 4.5, 0, 4.6], ['V', 3.6, 4.5, 45.4, 3.6]],
});
