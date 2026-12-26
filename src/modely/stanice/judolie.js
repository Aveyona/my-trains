// Jesenské údolie: žltá nízka zastávka s plochou strechou, krytým nástupišťom a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const judolie = blok({
  nazov: 'Jesenské údolie', p: [184180286, 481607167], os: [0.94684, 0.32170], podlazia: 1,
  obrys: [[22.5, 0.0], [22.5, 10.4], [0.0, 10.4], [0.0, 0.0]],
st: { OM: 0xe6c682, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a6658, LEM: 0x8a6a50, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 12, 2.2, 10.4, 3.9, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 2 }], [11.9, 22.5, 0.4, 10.2, 3.8, 's', { r: 2.5, w: 2.9, ow: [1.1, 1.5], k: [[14, 5]] }]], K: [[0, 12, 0, 2.3, 3.4, 'k', { l: 0x8a6a50, c: 0x8a867d, pod: 0xb5ae9e, st: 0x57342a, zs: 0.5, k: 3.5, h: 0.45 }]], T: [['N', 6, 3.65, -0.05, 3.2]],
});
