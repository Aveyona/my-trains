// Nové Košariská: sivá poschodová stanica s plochou strechou, tmavými výplňami okien a vyskladaným názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nkosariska = blok({
  nazov: 'Nové Košariská', p: [172770605, 480999359], os: [-0.85845, -0.51289], podlazia: 2,
  obrys: [[1.5, 10.0], [1.5, 5.5], [0.0, 5.5], [0.0, 3.2], [1.6, 3.2], [1.5, -0.0], [14.5, 0.0], [14.5, 0.6], [21.6, 0.6], [21.6, 1.3], [29.8, 1.3], [29.9, 3.4], [33.4, 3.3], [33.3, 10.1], [18.4, 10.1], [18.4, 12.1], [13.7, 12.1], [13.7, 10.0]],
st: { OM: 0xb5b2aa, SOK: 0x7a776f, vs: 0.6, RAM: 0x9a968c, LEM: 0x9a968e, DR: 0x57504a, KM: 0x9a5444 }, dl: 2.6,
  D: [[1.5, 14.5, 0, 10, 7.2, 'p', { n: 2, w: 3.2, ow: [1.8, 1.5], lh: 0.4, k: [[5, 7]] }], [14.4, 33.4, 1.3, 10.1, 3.7, 'p', { w: 3, ow: [1.5, 1.2] }]], T: [['N', 8, 4.05, 0, 5.4, 'NOVÉ KOŠARISKÁ', { bg: '#b5b2aa', fg: '#f2f2f2', h: 0.8 }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const y of [0.95, 4.55]) for (const x of [3.3, 6.5, 9.7, 12.9]) kv(x - 1.3, x + 1.3, y, y + 0.35, -0.05, 0, 0x57504a); },
});
