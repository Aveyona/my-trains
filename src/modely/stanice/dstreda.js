// Dunajská Streda: biela moderná budova s plochou strechou, pásmi okien, vežičkou a modrým prestrešením.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dstreda = blok({
  nazov: 'Dunajská Streda', p: [176086902, 479932499], os: [-0.88781, -0.46020], podlazia: 2,
  skryte: [[63.0, -0.7], [-112.8, 10.6], [138.2, 44.3], [144.3, 62.4], [127.9, 44.8], [-88.5, 13.6]],
  obrys: [[23.1, 0.0], [39.8, 0.0], [60.4, 0.1], [60.4, 10.9], [37.3, 10.9], [35.7, 10.9], [18.2, 10.9], [18.1, 8.7], [0.0, 8.8], [0.0, 0.0], [18.2, 0.0]],
st: { OM: 0xeeeeea, SOK: 0x8d8f90, RAM: 0x4a5a64, LEM: 0xdcdcd6, DR: 0x4a6f8a }, dl: 6.6,
  D: [[18.2, 60.4, 0, 10.9, 7.6, 'p', { pas: 1, w: 2.4, ow: [2, 2.1] }], [0, 18.2, 0, 8.8, 7.6, 'p', { w: 2.6 }], [60.4, 83.3, 0, 11.2, 4.1, 'p'], [50, 57, 3, 9, 10.4, 'p', { n: 3, w: 2 }]],
  K: [[23.2, 65.8, -3.4, 0, 3.6, 'k', { l: 0x3f7fa8, pod: 0xd9dcdc, st: 0x4a8ab5, zs: -2.8, k: 4.6 }]], T: [['N', 38, 7.1, 0, 7], ['S', 38, 4.4, 10.9, 7]],
});
