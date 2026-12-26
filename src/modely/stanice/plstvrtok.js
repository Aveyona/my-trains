// Plavecký Štvrtok: béžová poschodová stanica so štítom, hnedou strechou a širokým tmavým prístreškom s modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const plstvrtok = blok({
  nazov: 'Plavecký Štvrtok', p: [170076017, 483731967], os: [-0.21192, 0.97729], podlazia: 2,
  obrys: [[0.0, -0.0], [15.6, -0.0], [15.4, 9.1], [0.0, 9.1]],
st: { OM: 0xead8bc, SOK: 0x8a7a6a, vs: 0.6, RAM: 0x57443a, KR: 0x8a4c40, LEM: 0x57302a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.6,
  D: [[0, 9, 0, 9.1, 6.7, 'q', { r: 2.6, n: 2, w: 2.7, ow: [1, 1.4], k: [[7, 6]] }], [8.9, 15.5, 0.3, 9, 6.6, 's', { r: 2.4, n: 2, w: 3, ow: [1.1, 1.4] }]], K: [[-4, 15.5, -4, 0, 3.4, 'k', { l: 0x57443c, c: 0x8a867d, pod: 0xa89c8a, st: 0x57443c, zs: -3.3, k: 4.6, h: 0.5 }]], T: [['N', 6, 3.75, -4.05, 3.8]],
});
