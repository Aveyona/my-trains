// Čečejovce: biela prízemná výhybňa s plochou strechou, červeným lemom a záhonmi pred vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cecejovce = blok({
  nazov: 'Čečejovce', p: [210687348, 485865992], os: [-0.99999, 0.00375], podlazia: 1,
  obrys: [[20.8, 11.2], [20.9, 0.1], [15.0, -0.0], [9.6, 0.0], [0.1, 0.0], [-0.0, 11.2]],
st: { OM: 0xe6e5df, SOK: 0x57504a, RAM: 0x57443a, LEM: 0x8a4438, DR: 0x4a3a30, KM: 0x9a7a60 }, dl: 8,
  D: [[0, 20.8, 0.6, 11.2, 3.7, 'p', { ow: [1.8, 1.6], w: 3.2, pe: 0.8, k: [[11, 8]] }]], T: [['N', 4, 3.9, -0.24, 4, undefined, { bg: '#e6e5df', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const x of [5, 14]) { S.b.box(x, F + 0.1, -4.6, 4.6, 0.24, 1.6, 0xd9b83a).box(x, F + 0.24, -4.6, 4.3, 0.1, 1.3, 0x57452f); for (let i = 0; i < 9; i++) S.b.box(x - 1.9 + i * 0.48, F + 0.45, -4.6 + (i % 3 - 1) * 0.35, 0.34, 0.4, 0.34, [0x4f7a3a, 0xc0484a, 0x5f8a42][i % 3]); } },
});
