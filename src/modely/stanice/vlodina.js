// Veľká Lodina: krémový poschodový dom so sedlovou strechou a nízke krídlo so stĺpovým podchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vlodina = blok({
  nazov: 'Veľká Lodina', p: [211550182, 488568004], os: [0.40768, 0.91312], podlazia: 2,
  obrys: [[0.0, 2.1], [9.3, 2.1], [9.3, 0.0], [14.4, 0.0], [14.4, 1.7], [24.5, 1.7], [24.5, 10.7], [0.0, 10.7], [0.0, 9.7], [0.0, 3.9]],
st: { OM: 0xe9dfc8, SOK: 0x8a867c, vs: 0.8, RAM: 0x5f4a40, KR: 0x7a5648, LEM: 0x57392e, KM: 0x9a4a38 }, dl: 4.7,
  D: [[14.4, 24.5, 1.7, 10.7, 6.6, 's', { r: 3.4, w: 2.6, k: [[17, 6], [21, 5]] }], [0, 14.4, 3.9, 10.7, 3.7, 's', { r: 3, w: 2.8, k: [[10, 6]] }]],
  K: [[0, 14.4, 0.6, 3.9, 3.1, 'p', { c: 0x7a5648, st: 0xe3ddd0, k: 4.4, dy: 0.7 }]], T: [['V', 6.2, 4.6, 24.5, 4], ['N', 19.4, 4.2, 1.7, 4]],
});
