// Slepčany: svetlá nízka zastávka s plochou strechou, úzkymi oknami čakárne a vedľajším domom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const slepcany = blok({
  nazov: 'Slepčany', p: [183413878, 483162351], os: [-0.41697, 0.90892], podlazia: 1,
  obrys: [[9.6, 3.3], [9.5, 0.1], [20.6, 0.0], [20.6, 5.7], [25.3, 6.1], [25.5, 15.1], [14.7, 15.4], [14.4, 6.5], [0.0, 6.5], [0.0, 3.4]],
st: { OM: 0xdfdac8, SOK: 0x8a8474, vs: 0.4, RAM: 0x57443a, LEM: 0xc9c4b2, DR: 0x57342a }, dl: 3.2,
  D: [[9.5, 20.6, 0, 6.5, 3.6, 'p', { sk: 'N', w: 1.8, dv: 0, lh: 0.4 }], [14.5, 25.4, 6.4, 15.2, 3.8, 'v', { r: 1.8, w: 3 }], [0, 9.6, 3.3, 6.5, 3.2, 'p', { w: 3, ow: [1, 0.9], dv: 2 }]], T: [['N', 15, 3.85, -0.35, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
