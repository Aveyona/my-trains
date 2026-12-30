// Dobrá Niva: žltá stanica s vežovitou poschodovou časťou, presklenou dopravnou kanceláriou s balkónom a oranžovou strechou krídla.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dobraniva = blok({
  nazov: 'Dobrá Niva', p: [191018283, 484808646], os: [-0.09631, 0.99535], podlazia: 2,
  obrys: [[29.9, 15.2], [14.2, 15.4], [14.2, 13.4], [0.0, 13.4], [-0.0, 3.8], [16.9, 3.8], [16.8, 0.0], [22.4, 0.0], [22.4, 3.8], [29.9, 3.8]],
st: { OM: 0xe6cc86, SOK: 0xa89a84, vs: 0.6, RAM: 0x57342a, KR: 0xb8683e, LEM: 0x57302a, DR: 0x57302a, KM: 0xb0684a }, dl: 1.6,
  D: [[14.2, 29.9, 3.8, 15.2, 6.4, 'v', { r: 4.6, pe: 0.8, n: 2, w: 2.9, ow: [1.1, 1.5], kr: 0x6b4438, k: [[20, 9], [25, 9]] }], [0, 14.3, 3.8, 13.4, 4.5, 'v', { r: 4.5, pe: 0.8, w: 3, k: [[7, 9]] }], [16.9, 22.4, 0, 3.9, 3.3, 'p', { sk: 'NZV', w: 2.6, dv: 0, lh: 0.2 }]], K: [[7, 14.3, 1.6, 3.9, 3, 'p', { c: 0xb8683e, st: 0x8a3a30, k: 2.4, dy: 0.7 }]], T: [['N', 19.6, 0.95, -0.05, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const y of [3.95, 4.5]) { kv(16.9, 22.4, y, y + 0.06, 0.05, 0.11, 0x8a3a30); for (const x of [16.95, 22.35]) kv(x - 0.03, x + 0.03, y, y + 0.06, 0.05, 3.8, 0x8a3a30); } for (let x = 17; x < 22.4; x += 0.35) kv(x, x + 0.04, 3.5, 4.5, 0.06, 0.1, 0x8a3a30); },
});
