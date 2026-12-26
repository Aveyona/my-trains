// Kuchyňa: žltá nízka stanica s plochou strechou, veľkým názvom na atike a radom červenohnedých okien.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kuchyna = blok({
  nazov: 'Kuchyňa', p: [171372004, 484113001], os: [-0.01356, -0.99991], podlazia: 1,
  obrys: [[11.6, 10.2], [0.0, 10.3], [0.0, 0.0], [19.4, -0.0], [19.4, 2.5], [33.4, 2.5], [33.4, 14.6], [11.6, 14.6]],
st: { OM: 0xe2bc74, SOK: 0x9a7a5a, vs: 0.5, RAM: 0x7a3a30, LEM: 0xe6d2a0, DR: 0x6b302a }, dl: 3.4,
  D: [[11.6, 33.4, 2.5, 14.6, 4.2, 'p', { w: 3, ow: [1.7, 1.5], lh: 0.6 }], [0, 19.4, 0, 10.3, 4.2, 'p', { w: 3, ow: [1.7, 1.5], dv: 3, lh: 0.6 }]], T: [['N', 9.7, 4.75, -0.35, 5, undefined, { bg: '#e6d2a0', fg: '#3a2c28', h: 0.9 }]],
});
