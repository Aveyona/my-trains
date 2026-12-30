// Veľký Šariš: biela prízemná stanica s vysokou hnedou strechou, vikiermi a krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vsaris = blok({
  nazov: 'Veľký Šariš', p: [212027464, 490448019], os: [0.41741, 0.90872], podlazia: 1,
  obrys: [[20.5, 0.0], [20.6, 2.8], [31.1, 3.1], [31.0, 14.6], [0.2, 14.6], [0.0, 3.1], [13.9, 2.9], [13.9, 0.1]],
st: { OM: 0xefebe0, SOK: 0x8a867c, vs: 0.9, RAM: 0x5a4238, KR: 0x5f4a42, LEM: 0x3f2c26 }, dl: 1.5,
  D: [[0.1, 31, 3, 14.6, 5.7, 's', { r: 3.9, w: 2.8, k: [[9, 9], [23, 9]] }]], Q: [[13.9, 20.5, 'N', 5.4, 2.4, 5, { n: 1, m: 3 }]], T: [['N', 6, 3.75, 2.35, 3.6], ['Z', 8.8, 6.4, 0.1, 4]],
  e: (S, { F }) => { for (const x of [5, 9, 25, 29]) { S.b.box(x - 1, F + 6.6, 5, 1.3, 0.9, 1.4, 0xefebe0); S.okno('N', 4.3, x - 1, F + 6.6, 0.9, 0.6, { par: 0, p: 0 }); S.b.box(x - 1, F + 7.12, 5, 1.7, 0.14, 1.9, 0x5f4a42); } },
});
