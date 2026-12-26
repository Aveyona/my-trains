// Dubová: okrová prízemná stanica s dlhou hrdzavou strechou a červeným kruhom v štíte.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dubova = blok({
  nazov: 'Dubová', p: [194393193, 488136774], os: [0.91625, 0.40061], podlazia: 1,
  obrys: [[0.0, 0.0], [26.4, 0.6], [26.1, 11.6], [0.0, 11.6]],
st: { OM: 0xe2c08c, SOK: 0xa08a68, vs: 0.5, RAM: 0x6b4a3a, KR: 0x96543e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a4a3a }, dl: 2.3,
  D: [[0, 26.2, 0.4, 11.6, 4.7, 's', { r: 4, pe: 0.8, w: 3.4, ow: [1.1, 1.4], k: [[21, 4], [8, 4]] }]], T: [['N', 9, 3.45, 0.4, 2.6], ['V', 6, 4, 26.2, 3]],
  e: (S, { F }) => { for (const [x, s] of [[0, -1], [26.2, 1]]) S.b.rod([x + s * 0.02, F + 6, 6], [x + s * 0.08, F + 6, 6], 0.5, 0xa03030, 18).rod([x + s * 0.08, F + 6, 6], [x + s * 0.1, F + 6, 6], 0.3, 0xe6e2d8, 16); },
});
