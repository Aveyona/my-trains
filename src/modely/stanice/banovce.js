// Bánovce nad Bebravou: biela poschodová budova s ružovým stredom, sivou valbovou strechou a nízkym prístavkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const banovce = blok({
  nazov: 'Bánovce nad Bebravou', p: [182515803, 487201477], os: [-0.27816, -0.96054], podlazia: 2,
  obrys: [[26.4, 11.0], [-0.0, 11.0], [0.0, 5.1], [0.0, 0.0], [26.4, 0.1]],
st: { OM: 0xefece4, SOK: 0xa8485a, vs: 0.9, RAM: 0x5a4238, KR: 0x9a9a90, LEM: 0x6f6d64, KM: 0x9a4a38 }, dl: 4.6,
  D: [[7.6, 26.4, 0, 11, 7.2, 'v', { r: 3, w: 2.6, k: [[12, 5], [17, 4.6], [22, 5]] }], [0, 7.6, 0, 11, 3.9, 'v', { r: 2.2, h1: 0 }]],
  K: [[0, 27, -2.8, 0, 3.4, 'k', { l: 0x8a6a50, st: 0xb9a58a, zs: -2.2, k: 4.2 }]], T: [['N', 17, 4.45, 0, 5]],
  e: (S, { F }) => { S.b.box(17, F + 5.5, 0, 10.4, 3, 0.05, 0xb5606e); },
});
