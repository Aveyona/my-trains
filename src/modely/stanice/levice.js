// Levice: béžová poschodová budova s hnedou valbovou strechou a prístreškom po celej dĺžke.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const levice = blok({
  nazov: 'Levice', p: [185931303, 482109823], os: [-0.43002, -0.90282], podlazia: 2,
  obrys: [[27.1, 11.0], [27.1, 10.4], [7.8, 10.2], [2.0, 10.1], [2.1, 6.7], [0.0, 6.7], [0.1, 0.0], [12.0, 0.1], [12.0, 1.2], [49.4, 1.2], [49.5, 0.7], [56.1, 0.6], [56.1, 1.2], [71.2, 1.2], [71.4, 10.5], [56.2, 10.3], [56.3, 10.9], [49.6, 11.1], [49.7, 10.4], [41.7, 10.6]],
st: { OM: 0xe0d2b4, SOK: 0x8a6a58, vs: 1, RAM: 0x5a463c, KR: 0x7a4a3c, LEM: 0x57342a }, dl: 3.8,
  D: [[0, 12, 0, 10.2, 7.4, 'v', { r: 2.8 }], [12, 56, 1.2, 10.5, 7.2, 's', { r: 2.5, w: 2.9, k: [[24, 5], [42, 7]] }], [56, 71.3, 1.2, 10.4, 7.4, 'v', { r: 2.8 }]],
  K: [[-0.5, 72, -2.6, 0.4, 3.3, 'p', { c: 0x6a4a40, k: 4 }]], T: [['N', 34, 4.6, 1.2, 4], ['V', 5.8, 5, 71.3, 3.6], ['S', 34, 4.5, 10.5, 5]],
});
