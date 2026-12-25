// Veľké Kostoľany: dlhá biela prízemná stanica s červenohnedou strechou a štítom na konci.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vkostolany = blok({
  nazov: 'Veľké Kostoľany', p: [177741834, 485074432], os: [-0.58740, 0.80930], podlazia: 1,
  skryte: [[-6.1, 0.7], [-31.6, 2.1], [-35.3, -29.4], [17.7, -29.6], [-20.7, -29.0]],
  obrys: [[43.3, 13.7], [0.0, 13.7], [0.0, 2.0], [0.0, 0.0], [43.2, 0.0], [43.2, 0.3]],
st: { OM: 0xe6e1d4, SOK: 0x9a9488, vs: 0.7, RAM: 0x6b4a3c, KR: 0x94503e, LEM: 0x57352c, DR: 0xb0763c }, dl: 3.4,
  D: [[0, 43.2, 0.7, 13.7, 4.1, 's', { r: 3.4, w: 3, k: [[16, 6], [25, 8], [34, 6]] }]], Q: [[1, 11.6, 'N', 4.2, 3.4, 6, { n: 1, m: 3 }]], T: [['N', 6.3, 4.6, -0.05, 5]],
});
