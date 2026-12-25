// Slovenská Ľupča: dlhá nízka biela budova s červenou strechou a poschodovým blokom s plochou strechou na konci.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const slupca = blok({
  nazov: 'Slovenská Ľupča', p: [192765190, 487630629], os: [-0.83276, 0.55364], podlazia: 2,
  obrys: [[-0.0, 0.0], [6.0, -0.0], [40.7, -0.0], [40.7, 7.1], [10.8, 7.0], [10.9, 9.7], [3.4, 9.8], [3.3, 10.1], [0.1, 10.1]],
st: { OM: 0xe6e3d8, SOK: 0x8a867c, RAM: 0x6b5a4e, KR: 0xb03f34, LEM: 0x6b2c24 }, dl: 2.6,
  D: [[0, 10.9, 0, 10, 7.2, 'p', { w: 2.6 }], [10.9, 40.7, 0, 7.1, 3.9, 's', { r: 2.2, w: 3.4 }]], T: [['N', 5.4, 4.5, 0, 5]],
});
