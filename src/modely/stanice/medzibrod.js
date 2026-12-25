// Medzibrod: krémová prízemná stanica s tmavočerveným soklom: časť pod červenou valbovou strechou, časť s plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const medzibrod = blok({
  nazov: 'Medzibrod', p: [193576411, 487915153], os: [-0.94219, 0.33508], podlazia: 1,
  obrys: [[17.5, 13.8], [12.8, 13.8], [12.8, 12.7], [7.9, 12.7], [8.1, 6.1], [-0.0, 6.1], [0.0, 2.2], [25.8, 2.2], [25.8, 0.0], [28.9, 0.1], [28.8, 2.3], [40.4, 2.2], [40.3, 10.5], [36.0, 10.5], [36.1, 12.7], [17.5, 12.7]],
st: { OM: 0xeadfc4, SOK: 0x7a3a34, vs: 0.8, RAM: 0x6b4034, KR: 0xb0443a, LEM: 0x6b3a32, DR: 0x6b3f30, KM: 0xa85a44 }, dl: 1.3, lampy: 0,
  D: [[25.8, 40.4, 2.2, 12.4, 3.8, 'v', { r: 2.8, w: 2.8, k: [[31, 6]] }], [17.5, 25.8, 2.2, 13.8, 3.9, 'p', { sk: 'N', w: 2.4 }], [0, 17.5, 2.2, 6.1, 3.6, 'p', { w: 2.9 }], [7.9, 17.5, 6.1, 12.7, 3.6, 'p', { w: 2.9 }]], K: [[25.8, 40.4, 0.2, 2.3, 3.1, 'p', { c: 0xb0443a, st: 0x6b3f30, k: 3.4, dy: 0.6 }]], T: [['N', 21.6, 3.5, 2.2, 4]],
});
