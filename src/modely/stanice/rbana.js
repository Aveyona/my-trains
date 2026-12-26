// Rimavská Baňa: béžová dlhá poschodová stanica s nízkou hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rbana = blok({
  nazov: 'Rimavská Baňa', p: [199445377, 485100648], os: [-0.47149, 0.88187], podlazia: 2,
  obrys: [[0.0, 7.6], [0.1, -0.0], [23.1, 0.0], [22.9, 7.5]],
st: { OM: 0xdccaa4, SOK: 0x8a7a64, vs: 0.6, RAM: 0x57443a, KR: 0x7e5a4c, LEM: 0x57382c, DR: 0x57342a, KM: 0x9a5444 }, dl: 3.6,
  D: [[0, 15, 0, 7.6, 6.7, 's', { r: 1.7, n: 2, w: 2.9, ow: [1.2, 1.4], k: [[8, 4]] }], [14.9, 23, 0, 7.5, 3.6, 's', { r: 1.6, w: 2.8, ow: [1.2, 1.4] }]], T: [['N', 7.5, 4, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
