// Báhoň: nízky biely pavilón s plochou presahujúcou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bahon = blok({
  nazov: 'Báhoň', p: [174505923, 483059205], os: [-0.80755, 0.58979], podlazia: 1,
  obrys: [[0.0, 0.0], [14.5, 0.0], [15.6, 0.0], [15.7, 7.0], [11.9, 7.0], [11.9, 5.8], [0.1, 5.8]],
st: { OM: 0xebe9e2, SOK: 0x8a867c, RAM: 0x4a4a48, LEM: 0x9a978e, KM: 0x57504a }, dl: 12.2,
  D: [[0, 15.7, 0, 5.8, 3.5, 'p', { w: 2.8, ow: [1.6, 1.4], pe: 1.1, k: [[11, 4]] }], [11.9, 15.7, 5.8, 7, 3.2, 'p']], T: [['Z', 2.9, 3, 0, 2.6]],
});
