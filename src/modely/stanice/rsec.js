// Rimavská Seč: béžová poschodová budova s červenohnedou sedlovou strechou, svetlými komínmi a verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rsec = blok({
  nazov: 'Rimavská Seč', p: [202258562, 483066996], os: [0.99430, -0.10657], podlazia: 2,
  obrys: [[-0.0, 0.0], [23.8, 0.0], [23.8, 8.3], [19.6, 8.3], [19.6, 11.5], [5.2, 11.5], [5.1, 8.5], [0.0, 8.5]],
st: { OM: 0xd3c4a4, SOK: 0x9a8f7c, vs: 0.8, RAM: 0xd9d3c4, KR: 0x7a4438, LEM: 0x4a2c24, KM: 0xe3dccb }, dl: 3.9,
  D: [[0, 23.8, 0, 8.5, 7.2, 's', { r: 2.4, w: 2.9, k: [[5, 4], [11, 5], [18, 4]] }], [5.2, 19.6, 8.5, 11.5, 3.6, 'p']], K: [[5, 24.4, -2.8, 0, 3.2, 'p', { c: 0x57504a, st: 0x4a4038, k: 3.8 }]], T: [['Z', 4.2, 4.5, 0, 4.4]],
});
