// Zbojská: stará krémová prízemná stanica so zelenkavou plechovou strechou uprostred lesa.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zbojska = blok({
  nazov: 'Zbojská', p: [198411998, 487466908], os: [-0.70459, -0.70961], podlazia: 1,
  obrys: [[0.0, 0.0], [13.3, 0.0], [13.3, 7.4], [10.9, 7.4], [10.9, 9.3], [4.4, 9.3], [4.4, 7.2], [0.0, 7.2]],
st: { OM: 0xdfcfb0, SOK: 0xb07a5c, vs: 0.6, RAM: 0x57342a, KR: 0x5f6a60, LEM: 0x4a3a30, DR: 0x4a2c26, KM: 0xb5a898 }, dl: 4,
  D: [[0, 13.3, 0, 7.3, 3.7, 's', { r: 2.4, pr: 0.5, w: 3.1, ow: [1.4, 1.4], k: [[4, 3.6], [9, 3.6]] }], [4.4, 10.9, 7.2, 9.3, 2.9, 'p', { w: 3, dv: 0 }]], T: [['N', 6.65, 3.15, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
