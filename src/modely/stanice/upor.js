// Úpor: biela prízemná stanica s oranžovočervenou strechou a nízkou plochou časťou s červenými dverami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const upor = blok({
  nazov: 'Úpor', p: [216715528, 485773800], os: [-0.15417, 0.98804], podlazia: 1,
  obrys: [[13.5, -0.0], [13.5, 6.6], [0.0, 6.6], [0.0, 0.0]],
st: { OM: 0xeae8e2, SOK: 0x8f8a82, vs: 0.5, RAM: 0x7a3a34, KR: 0xa84c38, LEM: 0x57342a, DR: 0x8a302c, KM: 0x9a5444 }, dl: 3.6,
  D: [[13.4, 37.1, 0, 10.4, 3.9, 's', { r: 2.8, pr: 0.5, w: 3.2, ow: [1.1, 1.4], k: [[24, 6]] }], [0, 13.5, 0, 6.6, 3.5, 'p', { w: 2.8, ow: [1.2, 1.2], dv: 2 }]], T: [['N', 26, 3.35, 0, 1.8]],
});
