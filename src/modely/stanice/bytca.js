// Bytča: biela poschodová stanica s hnedými nárožiami, červenou strechou, stredným štítom a hnedou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bytca = blok({
  nazov: 'Bytča', p: [185531523, 492072129], os: [0.70671, -0.70750], podlazia: 2,
  obrys: [[12.8, 25.8], [0.1, 25.8], [0.0, 0.0], [12.5, -0.0]],
st: { OM: 0xe9e7e0, SOK: 0x9a8a7c, vs: 0.6, RAM: 0x57342a, KR: 0x963a38, LEM: 0x57282a, DR: 0x57342a, KM: 0x8a4a3c }, dl: 4.6,
  D: [[0, 17.8, 0.8, 10.4, 7.4, 's', { r: 2.6, n: 2, w: 2.9, ow: [1.1, 1.8], on: { sam: 0x7a5a4a }, k: [[3, 7], [15, 7]] }]], Q: [[5.6, 12.2, 'N', 8, 2.4, 5, { m: 3, n: 2 }], [5.6, 12.2, 'S', 8, 2.4, 5, { m: 3, n: 2 }]], K: [[0, 17.8, -2.6, 0.2, 3.3, 'p', { c: 0x57443c, st: 0x57342a, k: 3.5, dy: 0.6 }]], T: [['N', 8.9, 4.9, 0.05, 2.8], ['S', 8.9, 4.35, 11.15, 2.8]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const C = 0x6b4436; for (const [x, z, h, s] of [[0.3, 0.8, 7.3, -1], [17.5, 0.8, 7.3, -1], [5.9, 0.05, 7.9, -1], [11.9, 0.05, 7.9, -1], [0.3, 10.4, 7.3, 1], [17.5, 10.4, 7.3, 1], [5.9, 11.15, 7.9, 1], [11.9, 11.15, 7.9, 1]]) kv(x - 0.3, x + 0.3, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), C); },
});
