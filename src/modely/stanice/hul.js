// Hul: žltá poschodová stanica so štítom ku koľaji a nízkou prístavbou s plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hul = blok({
  nazov: 'Hul', p: [182655175, 480980105], os: [-0.71866, 0.69536], podlazia: 2,
  obrys: [[9.6, 11.8], [0.1, 11.8], [0.1, 1.0], [-0.0, -0.0], [9.7, 0.1]],
st: { OM: 0xe6cb86, SOK: 0x8a7a68, vs: 0.6, RAM: 0x57443a, KR: 0x8e4a38, LEM: 0x57302a, DR: 0x57302a, KM: 0xa8a49a }, dl: 4,
  D: [[0, 9.7, 0, 11.8, 6.9, 'q', { r: 3.1, n: 2, w: 2.4, ow: [0.9, 1.5], k: [[1.5, 8]] }], [-11.7, 0.1, 1, 12.1, 3.5, 'p', { w: 3, ow: [1.3, 1.4] }]], T: [['N', 4.85, 4.05, 0, 1.8]],
});
