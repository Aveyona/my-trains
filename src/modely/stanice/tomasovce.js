// Tomášovce: béžová stanica s vysunutou tmavou plochou strechou, sklobetónovými oknami, vyšším blokom a komínom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const tomasovce = blok({
  nazov: 'Tomášovce', p: [196264476, 483692147], os: [0.62173, 0.78323], podlazia: 2,
  obrys: [[0.0, 14.3], [0.0, 0.0], [42.3, 0.0], [42.3, 0.5], [42.2, 9.9], [22.2, 9.9], [22.2, 14.3]],
st: { OM: 0xd3c7a8, SOK: 0x7a7060, RAM: 0x57483c, LEM: 0x3f342c, DR: 0x4a3a30 }, dl: 7,
  D: [[0, 42.3, 1.6, 10, 4.2, 'p', { ow: [2, 1.6], w: 3.4, pe: 0.9, lh: 0.45 }], [0, 22.2, 10, 14.3, 4, 'p', { ow: [1.8, 1.5], w: 3.4 }], [42.2, 50.3, 0.5, 13.6, 7.2, 'p', { w: 2.9, lem: 0xb5a888 }]], K: [[2, 40, -1.6, 1.6, 4.1, 'k', { l: 0x3f342c, c: 0x57504a, pod: 0x8a7a64, st: 0x57483c, zs: -0.8, k: 6.2, h: 0.4 }]], T: [['Z', 5.6, 3.6, 0, 3.4], ['N', 21, 4.3, -1.6, 5]],
  e: (S, { F }) => { S.b.box(41.6, F + 5.8, 8, 1.2, 11.6, 1.2, 0xc9bc9c).box(41.6, F + 11.7, 8, 1.4, 0.2, 1.4, 0x8a8070); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) S.b.box(-0.03, F + 1.1 + j * 0.62, 7.4 + i * 0.75, 0.05, 0.54, 0.67, 0x9fb0ae); },
});
