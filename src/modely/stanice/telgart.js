// Telgárt: biely poschodový dom so sivým orámovaním a červenou stanovou strechou, nízke krídlo a vstupný prístavok.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const telgart = blok({
  nazov: 'Telgárt', p: [201864278, 488400161], os: [-0.51331, 0.85821], podlazia: 2,
  obrys: [[0.0, 14.6], [0.0, 2.6], [7.3, 2.6], [7.3, -0.0], [10.6, 0.0], [10.6, 1.3], [10.6, 2.6], [14.6, 2.6], [16.2, 2.6], [17.9, 2.6], [17.9, 12.1], [12.6, 12.1], [12.6, 14.6]],
st: { OM: 0xefece4, SOK: 0x8a867c, vs: 0.9, RAM: 0x5f4a40, KR: 0xa8453a, LEM: 0x6b2f28, KM: 0x9a4a38 }, dl: 3.6,
  D: [[0, 12.6, 2.6, 14.6, 8.2, 'v', { r: 3.1, w: 2.6, k: [[5, 8.4], [8, 8.4]] }], [12.6, 17.9, 2.6, 12.1, 4.3, 's', { r: 3.1, k: [[16, 7]] }], [7.3, 10.6, 0, 2.7, 3.2, 'p', { w: 2 }]],
  T: [['N', 4, 4.7, 2.6, 3.4], ['Z', 8.6, 4.7, 0, 3.6]], e: (S, { F }) => { for (const x of [0, 12.6]) for (const z of [2.6, 14.6]) S.b.box(x, F + 3.8, z, 0.5, 6.6, 0.5, 0xb5b0a4); },
});
