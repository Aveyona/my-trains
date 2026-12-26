// Štrkovec: sivá budova výhybne s plochou strechou, vyššou časťou s vysokými oknami a nižším krídlom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const strkovec = blok({
  nazov: 'Štrkovec', p: [203280344, 483550088], os: [0.15224, 0.98834], podlazia: 1,
  obrys: [[0.0, 13.2], [0.0, 0.0], [16.3, 0.0], [16.3, 13.2]],
st: { OM: 0xb9b0a2, SOK: 0x8f887c, vs: 0.3, RAM: 0x9a948a, LEM: 0x8a8278, DR: 0x57443a }, dl: 3,
  D: [[0, 9.2, 0, 13.2, 5, 'p', { n: 1, sk: 'NS', w: 1.9, pe: 0.15 }], [9.2, 16.3, 2.4, 10.8, 3.3, 'p', { w: 2.4, ow: [1.5, 1.4], pe: 0.2 }]], T: [['N', 12.7, 2.95, 2.4, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
