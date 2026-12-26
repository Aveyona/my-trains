// Lúky pod Makytou: biela stanica s tehlovými pásmi, červenou strechou s malým štítom a nízkym bočným domčekom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const luky = blok({
  nazov: 'Lúky pod Makytou', p: [182276945, 491909752], os: [0.90486, 0.42571], podlazia: 2,
  obrys: [[24.4, 0.0], [24.3, 9.5], [19.9, 9.5], [19.7, 11.5], [11.4, 11.5], [10.8, 12.3], [7.7, 12.3], [7.4, 11.3], [-0.0, 11.3], [0.5, 0.0]],
st: { OM: 0xeae8e2, SOK: 0x8a7a72, vs: 0.6, RAM: 0x6b3030, KR: 0x943a38, LEM: 0x57302a, DR: 0x57302a, KM: 0x8a4438 }, dl: 4.4,
  D: [[0, 24.4, 0, 11, 6.9, 'v', { r: 3.5, pe: 0.8, n: 2, w: 2.9, ow: [1.4, 1.5], k: [[8, 7], [17, 7]] }], [-26, -8.7, 0, 9, 3.6, 's', { r: 2.4, w: 3 }]], Q: [[9, 15.4, 'N', 6.9, 2.6, 5, { n: 2, m: 2 }]], K: [[-8.7, 0, 0.6, 5, 3.1, 'p', { c: 0x943a38, st: 0x57302a, k: 3.5, dy: 0.6 }]], T: [['N', 12.2, 4.05, -0.8, 4.2]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const [a, b] of [[0, 9], [15.4, 24.4]]) kv(a, b, 3.55, 3.85, -0.05, 0, 0xa86458); kv(0, 24.4, 3.55, 3.85, 11, 11.05, 0xa86458); },
});
