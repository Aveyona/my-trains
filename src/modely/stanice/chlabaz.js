// Chľaba zastávka: dve staré kamenno-omietané prízemné budovy s hnedočervenými dverami a sivou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const chlabaz = blok({
  nazov: 'Chľaba zastávka', p: [188283103, 478247469], os: [0.99999, 0.00483], podlazia: 1,
  obrys: [[6.9, 0.0], [0.0, 0.0], [0.0, 9.8], [6.9, 9.8]],
st: { OM: 0xd9cdb4, SOK: 0xa89c86, vs: 0.6, RAM: 0x7a3434, KR: 0x7a6e64, LEM: 0x57443a, DR: 0x7a3434, KM: 0x8a5a4c }, dl: 1.6, lampy: 0,
  D: [[0, 6.9, 0, 9.8, 3.8, 'q', { r: 2, w: 2.6, ow: [1, 1.5], dv: 2 }], [-11.7, -1.1, 0, 4.8, 3.6, 's', { r: 1.6, w: 2.7, ow: [1.1, 1.5], dv: 2, k: [[-6, 2.4]] }]], T: [['N', -6.4, 3.1, 0, 3.2]],
});
