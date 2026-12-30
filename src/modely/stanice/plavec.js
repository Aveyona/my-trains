// Plaveč: krémová poschodová budova s nízkou sedlovou strechou a pásmi okien, vedľa nej prízemné krídlo.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const plavec = blok({
  nazov: 'Plaveč', p: [208508589, 492690109], os: [0.88447, -0.46660], podlazia: 2,
  obrys: [[54.5, 2.0], [54.5, -0.0], [77.3, 0.0], [77.3, 16.6], [51.5, 16.6], [51.4, 14.1], [24.6, 14.1], [24.8, 19.7], [0.1, 20.0], [0.0, 3.5], [18.2, 3.4], [18.2, 2.0]],
st: { OM: 0xe9dcb4, SOK: 0x8a8274, RAM: 0x8f8a80, KR: 0x7a4a40, LEM: 0x5a4a42 }, dl: 11,
  D: [[54.5, 77.3, 0, 16.6, 8, 's', { r: 2.4, w: 2.6, ow: [1.7, 1.7] }], [24.6, 54.5, 2, 14.1, 11.3, 's', { n: 2, r: 1.6, w: 2.6, ow: [1.7, 1.7] }], [0, 24.6, 3.5, 19.7, 4, 's', { r: 3.2 }]],
  K: [[26, 54, -0.8, 2, 3.5, 'k', { l: 0xc9c2b2, st: 0x8f8a80, zs: -0.2, k: 5 }]], T: [['N', 39, 4.4, 2, 4]],
});
