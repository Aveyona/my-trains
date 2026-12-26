// Raslavice: biela stanica s plochou strechou: poschodový blok a nízka časť s krytým nástupišťom na zelených stĺpikoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const raslavice = blok({
  nazov: 'Raslavice', p: [213144061, 491494251], os: [-0.74155, -0.67090], podlazia: 2,
  obrys: [[25.0, 11.3], [21.2, 11.4], [21.2, 11.8], [11.5, 12.0], [11.1, 13.3], [2.9, 13.5], [2.7, 3.4], [0.1, 3.5], [0.0, -0.0], [20.8, -0.0], [21.0, 2.8], [24.8, 2.7]],
st: { OM: 0xe2e1db, SOK: 0xa09a8e, vs: 0.5, RAM: 0x57443a, LEM: 0xa8a39a, DR: 0x57342a, KM: 0xc9c4ba }, dl: 0.9,
  D: [[11.3, 25, 3, 11.6, 6.9, 'p', { n: 2, w: 2.8, ow: [1.4, 1.4], lh: 0.35, k: [[14, 9]] }], [2.7, 11.4, 3, 13.4, 3.8, 'p', { w: 2.8, ow: [1.5, 1.5] }], [16, 20.9, 0.1, 3.1, 3.4, 'p', { sk: 'N', dv: 0, w: 2.4 }]], K: [[0, 16, 0.1, 3.1, 3.4, 'k', { l: 0x6b655c, c: 0x8a867d, pod: 0xb5b0a4, st: 0x3f5f4a, zs: 0.6, k: 4, h: 0.5 }]], T: [['N', 9, 3.5, 0.05, 3.4]],
});
