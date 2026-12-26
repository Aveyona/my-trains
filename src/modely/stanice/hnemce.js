// Hontianske Nemce: béžová stanica s poschodovou budovou a dlhým krídlom, ktorého čakáreň má hnedé stĺpy a široký názov.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hnemce = blok({
  nazov: 'Hontianske Nemce', p: [189927663, 482802960], os: [0.05337, 0.99857], podlazia: 2,
  obrys: [[0.0, 0.0], [44.7, 0.0], [44.7, 11.6], [29.4, 11.6], [29.4, 9.0], [0.0, 9.0]],
st: { OM: 0xdccfae, SOK: 0x8a7a68, vs: 0.5, RAM: 0xd9d4c8, KR: 0x4f4642, LEM: 0x4a332a, DR: 0x57342a, KM: 0x6b5a50 }, dl: 4.4,
  D: [[29.4, 44.7, 0, 11.6, 7, 'v', { r: 2.8, pe: 0.7, n: 2, w: 3, ow: [1.2, 1.5], k: [[36, 6]] }], [19.5, 29.5, 0, 9, 4.1, 's', { r: 2.8, w: 3 }], [9, 19.6, 2.8, 9, 4.1, 'p', { w: 3 }], [0, 9.1, 0, 9, 4.1, 's', { r: 2.8, w: 3, k: [[6, 5]] }]], T: [['N', 14.3, 3.85, -0.05, 6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 4.5, 3.8, 0, 4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const K = 0x4f4642, y = F + 4.1, t = F + 7; S.b.quad([9, y, -0.5], [19.5, y, -0.5], [19.5, t, 4.5], [9, t, 4.5], K); S.b.quad([9, t, 4.5], [19.5, t, 4.5], [19.5, y, -0.5], [9, y, -0.5], K); S.b.quad([9, t, 4.5], [19.5, t, 4.5], [19.5, y, 9.5], [9, y, 9.5], K); S.b.quad([9, y, 9.5], [19.5, y, 9.5], [19.5, t, 4.5], [9, t, 4.5], K); kv(9, 19.5, 3.5, 4.1, 0, 0.35, 0x6b3a30); for (const x of [10, 12.6, 16, 18.6]) kv(x - 0.3, x + 0.3, 0, 3.6, 0, 0.5, 0x6b3a30); },
});
