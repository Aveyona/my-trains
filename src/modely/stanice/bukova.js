// Buková: sivá poschodová budova zastávky s plochou strechou v lese.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bukova = blok({
  nazov: 'Buková', p: [174507487, 485514771], os: [0.48223, -0.87604], podlazia: 2,
  obrys: [[8.9, 0.0], [8.9, 11.8], [0.0, 11.8], [-0.0, 1.4], [2.9, 1.4], [2.9, 0.0]],
st: { OM: 0xb9b5ac, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x8a857c, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 8.9, 1.4, 11.8, 6.6, 'p', { w: 2.9, ow: [1.4, 1.3], n: 2, lh: 0.35 }], [2.9, 8.9, 0, 1.5, 3.2, 'p', { w: 2.9, ow: [1.4, 1.3] }]], T: [['N', 6, 4, 1.4, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
