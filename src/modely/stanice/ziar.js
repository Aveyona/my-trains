// Žiar nad Hronom: biely poschodový dom s hnedým orámovaním a štítmi, vedľa neho dlhé nízke krídlo.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ziar = blok({
  nazov: 'Žiar nad Hronom', p: [188704174, 485787156], os: [-0.79404, 0.60787], podlazia: 2,
  obrys: [[-0.0, 0.0], [43.6, 0.0], [43.6, 4.0], [47.4, 4.1], [47.4, 8.1], [21.9, 8.2], [21.9, 11.1], [16.3, 11.1], [16.4, 8.2], [8.6, 8.3], [8.7, 11.0], [0.1, 11.1]],
st: { OM: 0xf0ece0, SOK: 0x7a4a3a, vs: 1, RAM: 0x6b3f30, KR: 0x7a4638, LEM: 0x5a3228 }, dl: 4.4,
  D: [[0, 21.9, 0, 11, 7.4, 's', { r: 3.2, k: [[7, 5]] }], [21.9, 47.4, 0, 8.2, 3.9, 'p', { lem: 0x9a5040 }], [-11.9, -0.4, 5, 11.2, 3.4, 's', { r: 1.8, c: 0xa8845a }]],
  Q: [[7.6, 15.4, 'N', 7.6, 3.2]], T: [['N', 11.5, 4.1, -0.75, 6], ['V', 5.5, 7.8, 21.9, 4]],
  e: (S, { F }) => { for (const x of [0, 21.9]) S.b.box(x, F + 4.2, 0, 0.5, 6.8, 0.4, 0x9a5a44); for (const x of [7.6, 15.4]) S.b.box(x, F + 4.2, -0.75, 0.5, 6.8, 0.3, 0x9a5a44); S.b.box(10.9, F + 4.65, -0.02, 21.9, 0.22, 0.14, 0x9a5a44); S.sedlo(1, -3, -0.8, 10, 13, F + 2.9, F + 3.9, { pe: 0.3, pr: 0.2, st1: 0 }); for (const x of [10, 13]) S.b.box(x, F + 1.4, -2.8, 0.18, 2.9, 0.18, 0x6b3f30); },
});
