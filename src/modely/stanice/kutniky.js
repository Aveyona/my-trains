// Kútniky: svetlomodrá prízemná stanica so sivou strechou a troma komínmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kutniky = blok({
  nazov: 'Kútniky', p: [176525717, 479829467], os: [-0.93221, -0.36192], podlazia: 1,
  obrys: [[0.0, 0.0], [17.4, 0.0], [17.4, 9.7], [11.2, 9.7], [11.2, 9.3], [7.7, 9.3], [7.7, 6.3], [-0.0, 6.3]],
st: { OM: 0xd5dce2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57636b, KR: 0x7c7a76, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 2.6, lampy: 0,
  D: [[0, 17.4, 0, 8, 3.9, 's', { r: 2.7, w: 2.9, ow: [1.1, 1.5], k: [[5, 4], [9, 4], [12, 4]] }]], T: [['N', 5, 3.3, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
