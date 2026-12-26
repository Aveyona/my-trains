// Strážske: svetlozelená dlhá prízemná stanica s červenou strechou a vyšším stredným štítom s modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const strazske = blok({
  nazov: 'Strážske', p: [218251748, 488672523], os: [-0.06317, -0.99800], podlazia: 1,
  obrys: [[-0.0, 11.6], [0.0, 0.0], [54.6, 0.0], [54.6, 11.6]],
st: { OM: 0xd3dcc8, SOK: 0x57645c, vs: 0.8, RAM: 0x57443a, KR: 0x983e36, LEM: 0x57302a, DR: 0x57302a, KM: 0x9a5444 }, dl: 5,
  D: [[0, 54.6, 0.7, 11.6, 4.4, 'v', { r: 3.3, pe: 0.8, w: 3.2, ow: [1.5, 1.7], dv: 6, k: [[12, 7], [40, 7]] }]], Q: [[24, 31, 'N', 6, 2.2, 6, { n: 1, m: 3 }], [24, 31, 'S', 6, 2.2, 6, { n: 1, m: 3 }]], T: [['N', 27.5, 4.7, -0.05, 3.4], ['S', 27.5, 4.7, 12.35, 3.4]],
});
