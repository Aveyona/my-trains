// Skalité: výstavná biela poschodová stanica z roku 1884 so stredným štítom, ružovými šambránami a tmavým soklom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const skalite = blok({
  nazov: 'Skalité', p: [188915908, 494980500], os: [0.99296, -0.11847], podlazia: 2,
  skryte: [[103.2, 40.1], [201.8, 21.2]],
  obrys: [[19.2, 11.8], [18.1, 11.7], [13.0, 11.6], [13.0, 11.9], [8.1, 11.8], [6.3, 11.8], [6.3, 11.4], [0.0, 11.4], [0.4, 0.1], [6.6, 0.2], [6.6, -0.0], [13.3, 0.1], [13.3, 0.5], [19.5, 0.7]],
st: { OM: 0xf0e6e0, SOK: 0x5c5450, vs: 1, RAM: 0xece8de, KR: 0x57504c, LEM: 0x4a3a34, DR: 0x57392e, KM: 0x9a5444 }, dl: 4,
  D: [[0, 19.4, 0.4, 11.5, 9.7, 's', { r: 2.7, pe: 0.8, n: 2, w: 3, ow: [1.1, 1.9], on: { sam: 0xc98f7c }, k: [[4, 6], [15.4, 6]] }]], Q: [[6.5, 13.1, 'N', 10.1, 2.7, 5, { n: 2, m: 3 }], [6.5, 13.1, 'S', 10.1, 2.7, 5, { n: 2, m: 3 }]], T: [['N', 9.8, 8.2, -0.35, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const C = 0xc98f7c, r = (x0, x1, y0, y1, z) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, z, x1 - x0, y1 - y0, 0.14, C); for (const [z, q] of [[0.38, -0.37], [11.52, 12.27]]) { for (const x of [0.25, 19.15]) r(x - 0.25, x + 0.25, 1, 8.3, z); for (const x of [6.75, 12.85]) r(x - 0.25, x + 0.25, 1, 8.7, q); for (const [a, c, w] of [[0, 6.5, z], [13.1, 19.4, z], [6.5, 13.1, q]]) { r(a, c, 4.5, 4.75, w); r(a, c, 1, 1.15, w); } } },
});
