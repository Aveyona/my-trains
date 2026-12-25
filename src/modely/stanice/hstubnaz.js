// Horná Štubňa zastávka: malá biela zastávka s plochou strechou, vyšším bočným múrom a tmavou strieškou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hstubnaz = blok({
  nazov: 'Horná Štubňa zastávka', p: [188699337, 488226319], os: [-0.75200, -0.65917], podlazia: 1,
  obrys: [[-0.0, 5.7], [0.0, -0.0], [12.7, 0.0], [12.7, 5.7]],
st: { OM: 0xe4e2da, SOK: 0xb5b2a8, vs: 0.3, RAM: 0x57443c, LEM: 0x8d8a82, DR: 0x57342c }, dl: 1.8, lampy: 0,
  D: [[0, 10.4, 0.8, 5.7, 3.1, 'p', { w: 2.4, ow: [0.9, 1.2] }], [10.4, 12.7, 0, 5.7, 3.9, 'p', { bez: 'NSZV', dv: 0 }]], K: [[0, 10.4, -0.4, 0.9, 2.95, 'k', { l: 0x57342c, c: 0x57342c, pod: 0x7a5a4c, st: 0x57342c, zs: 0.7, k: 9, rs: 0.02, h: 0.3 }]], T: [['N', 11.55, 3.35, 0, 2.2, 'HORNÁ ŠTUBŇA ZASTÁVKA']],
});
