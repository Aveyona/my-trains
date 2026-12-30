// Kozelník: krémový poschodový dom so stanovou strechou a nízke krídlo s otvorenou čakárňou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kozelnik = blok({
  nazov: 'Kozelník', p: [190047296, 485158559], os: [-0.36952, 0.92922], podlazia: 2,
  obrys: [[-0.0, 9.9], [0.0, 0.0], [32.3, 0.0], [32.3, 8.3], [24.4, 8.3], [24.4, 10.0]],
st: { OM: 0xe9dcae, SOK: 0x7a6a58, vs: 1, RAM: 0x6b4a38, KR: 0x5f4a40 }, dl: 3.6,
  D: [[0, 11.4, 0, 9.9, 8.5, 'v', { r: 3.9, k: [[4, 5], [8, 5]] }], [11.4, 32.3, 0, 8.4, 4.6, 'v', { r: 2.6, h0: 0, k: [[14, 4]] }]], T: [['N', 22, 3.55, -0.64, 3.4], ['Z', 5, 5.7, 0, 3.4]],
  e: (S, { F }) => { S.b.box(22, F + 1.5, -0.04, 6.4, 2.9, 0.2, 0x33291f); for (const x of [18.8, 22, 25.2]) S.b.box(x, F + 1.6, -0.16, 0.24, 3.1, 0.24, 0x5e4030); },
});
