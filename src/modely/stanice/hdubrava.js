// Hronská Dúbrava: biela poschodová budova s hnedou strechou, nižšie krídlo a drevená veranda po celej dĺžke.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hdubrava = blok({
  nazov: 'Hronská Dúbrava', p: [189902422, 485761614], os: [-0.40342, -0.91502], podlazia: 2,
  obrys: [[7.4, -0.0], [35.8, 0.4], [48.2, 0.5], [48.1, 12.0], [4.2, 12.0], [0.1, 11.6], [0.0, 4.5], [4.1, 4.4], [4.2, 0.7]],
st: { OM: 0xefece2, SOK: 0x7a6a5e, vs: 1, RAM: 0x5f4236, KR: 0x8f4c3a, LEM: 0x5a3228 }, dl: 3.4,
  D: [[4.2, 31, 0.5, 12, 8.4, 's', { r: 2.8, w: 2.7, k: [[11, 5], [23, 7]] }], [31, 48.2, 0.5, 12, 5.1, 's', { r: 2.9 }], [0, 4.2, 4.5, 11.6, 3.8, 's', { r: 1.8 }]],
  K: [[3.8, 48.6, -2.8, 0.5, 3.2, 'p', { c: 0x8a5040, k: 3.6 }]], T: [['N', 17.6, 4.45, 0.5, 6], ['Z', 6.2, 6.3, 4.2, 5]],
});
