// Kúty: biela poschodová budova s hnedým pásom a červenou valbovou strechou, vedľa nej vysoký biely blok so zvislými rebrami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kuty = blok({
  nazov: 'Kúty', p: [170474057, 486623054], os: [-0.42529, 0.90506], podlazia: 3,
  skryte: [[59.3, -3.0]],
  obrys: [[68.0, 14.6], [57.2, 14.4], [57.2, 12.4], [47.9, 12.6], [41.7, 12.7], [41.7, 14.8], [31.1, 15.0], [25.5, 15.1], [25.4, 13.1], [0.5, 13.4], [0.2, 9.1], [-0.0, 0.0], [31.2, 0.0], [35.3, 0.0], [40.4, 0.1], [44.3, 0.2], [50.4, 0.4], [52.2, 0.4], [63.5, 0.7], [67.9, 0.7], [68.0, 2.4], [68.0, 4.5], [68.0, 12.0]],
st: { OM: 0xefece3, SOK: 0x6b625a, RAM: 0x5a4238, KR: 0xb04a34, LEM: 0x6b3a2c }, dl: 11.4,
  D: [[17, 68, 0.3, 13, 7.6, 'v', { r: 4.2, k: [[30, 5], [55, 8]] }], [0, 17, 0, 13.3, 4.4, 's', { r: 3 }], [-67.1, -16.8, -0.6, 14.6, 14.5, 'p', { w: 2.6, ow: [1.5, 1.8], n: 4, lem: 0xe3e1da }]],
  Q: [[25.4, 41.7, 'S', 7.6, 4.6], [24, 38, 'N', 7.8, 4.6]], K: [[0, 63.4, -6.7, 0.2, 3.5, 'p', { c: 0x5a4038, dy: 0.9 }]], T: [['N', 31, 9, -0.45, 4], ['N', 50, 3.3, -6.7, 4]],
  e: (S, { F }) => { S.b.box(42.5, F + 4.4, 6.6, 51.1, 0.9, 12.86, 0x5a4238); for (let i = 0; i <= 19; i++) for (const z of [-0.85, 14.85]) S.b.box(-66.8 + i * 2.6, F + 9.4, z, 0.4, 10.4, 0.5, 0xf2f0ea); },
});
