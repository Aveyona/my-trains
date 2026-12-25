// Tatranská Lomnica: drevená červenohnedá stanica so strmým stredným štítom, sivou strechou a vyrezávanou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const tlomnica = blok({
  nazov: 'Tatranská Lomnica', p: [202794417, 491644563], os: [0.27415, -0.96169], podlazia: 1,
  skryte: [[129.4, 17.3], [23.3, 20.4], [24.7, -192.7], [113.7, 5.4]],
  obrys: [[29.0, 1.6], [33.4, 1.4], [33.4, 2.3], [37.2, 2.2], [37.2, 0.8], [50.1, 0.0], [50.3, 2.6], [50.2, 4.1], [49.9, 9.1], [43.9, 11.6], [40.8, 11.6], [40.7, 12.6], [38.0, 12.7], [38.1, 11.8], [32.5, 11.8], [24.0, 11.6], [24.0, 12.7], [17.7, 12.7], [17.7, 11.6], [9.2, 11.9], [9.3, 14.1], [0.3, 14.4], [-0.0, 6.3], [0.9, 6.3], [0.8, 4.7], [9.0, 4.8], [8.8, 1.6], [10.1, 1.6]],
st: { OM: 0x8f4438, SOK: 0x7d7a72, vs: 0.9, RAM: 0xe3d9c4, KR: 0x6f757a, LEM: 0x4a2c26, DR: 0x4a2c26 }, dl: 2.6,
  D: [[9, 41, 1.6, 11.8, 5, 's', { r: 4.4, w: 2.8, k: [[14, 7]] }], [0, 9, 4.8, 14.2, 3.9, 'q', { r: 3 }], [41, 50.2, 2.6, 10.6, 3.9, 's', { r: 3 }]],
  Q: [[18.5, 31.5, 'N', 6, 6.4, 6, { n: 1 }], [18.5, 31.5, 'S', 6, 6.4, 6, { n: 1 }]], K: [[4, 48, -1.6, 1.6, 3.2, 'p', { c: 0x6f757a, st: 0x5a2f28, k: 3.1 }]], T: [['N', 25, 4.6, 0.85, 6.6, undefined, { bg: '#efe9da', fg: '#4a2c26' }]],
  e: (S, { F }) => { for (const [z, s] of [[0.78, -1], [12.62, 1]]) { for (const y of [6.1, 7.7]) S.b.box(25, F + y, z, y > 7 ? 9 : 12.6, 0.18, 0.08, 0x4a2c26); for (const q of [-3.6, 0, 3.6]) S.b.box(25 + q, F + 7.6, z, 0.18, q ? 3 : 0.1, 0.08, 0x4a2c26); for (const q of [-1, 1]) S.b.rod([25 + q * 6.4, F + 6, z + s * 0.05], [25 + q * 1.6, F + 10.6, z + s * 0.05], 0.1, 0x4a2c26, 4); } },
});
