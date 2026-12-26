// Martinová: biela prízemná stanica so sivou stanovou strechou a dvoma komínmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const martinova = blok({
  nazov: 'Martinová', p: [182801290, 481987168], os: [-0.26354, -0.96465], podlazia: 1,
  obrys: [[0.0, 0.0], [11.2, 0.0], [11.2, 9.0], [-0.0, 9.0]],
st: { OM: 0xe6e2da, SOK: 0x8a8278, vs: 0.6, RAM: 0x57443a, KR: 0x9a968e, LEM: 0x57443a, DR: 0x57342a, KM: 0xa85a48 }, dl: 4.4, lampy: 0,
  D: [[0, 11.2, 0, 9, 3.9, 'v', { r: 3.1, pe: 0.6, w: 3.4, ow: [1, 1.4], k: [[4.8, 4.5], [6.8, 4.5]] }]], T: [['N', 5.6, 3.3, 0, 2.6]],
});
