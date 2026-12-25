// Nemšová: nízka budova s dlhým hnedočerveným prestrešením a béžovou poschodovou nadstavbou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nemsova = blok({
  nazov: 'Nemšová', p: [181215114, 489677262], os: [0.72413, 0.68966], podlazia: 2,
  obrys: [[37.1, 9.9], [28.3, 10.0], [28.3, 10.5], [21.6, 10.6], [21.6, 10.0], [0.5, 10.0], [0.5, 4.1], [0.0, 4.0], [-0.0, 2.5], [0.5, 2.5], [0.5, 0.7], [21.5, 0.6], [21.6, 0.0], [28.4, 0.0], [28.3, 0.6], [37.2, 0.6]],
st: { OM: 0xd9c0a0, SOK: 0x7a6a5e, RAM: 0x6b4438, LEM: 0x6b332c, DR: 0x6b332c }, dl: 8,
  D: [[0.5, 37.2, 0.6, 10, 4.1, 'p', { ow: [1.8, 1.7], w: 3 }], [11, 29, 1.6, 9.6, 7.4, 'p', { ow: [2.1, 1.4], w: 3.2, lem: 0xb59a7c }]],
  K: [[-0.6, 38.2, -3.4, 0.6, 3.5, 'k', { l: 0x7a332c, c: 0x7a4038, pod: 0x9a8a78, st: 0x7a332c, zs: -2.6, k: 4.2, h: 0.55 }]], T: [['N', 20, 6.9, 1.6, 5]],
});
