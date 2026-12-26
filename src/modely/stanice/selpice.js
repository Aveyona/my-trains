// Šelpice: žltá prízemná stanica s hnedými nárožiami, veľkým štítom ku koľaji a dlhým krídlom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const selpice = blok({
  nazov: 'Šelpice', p: [175371663, 484280205], os: [0.32325, 0.94631], podlazia: 1,
  obrys: [[0.0, 8.9], [0.0, 0.0], [7.1, -0.0], [20.8, 0.0], [29.7, 0.0], [29.7, 11.0], [19.2, 11.0], [19.2, 8.9]],
st: { OM: 0xe0b45a, SOK: 0x6b4a3a, vs: 0.7, RAM: 0xe9e2cc, KR: 0x7a5a4a, LEM: 0x57342a, DR: 0x57302a, KM: 0x8a4a3c }, dl: 4,
  D: [[19.2, 29.7, 0, 11, 4.4, 'q', { r: 3.5, w: 2.6, ow: [1.2, 1.8] }], [0, 19.3, 0, 8.9, 3.8, 's', { r: 2.5, w: 3, ow: [1.1, 1.7], k: [[6, 4], [14, 4]] }]], T: [['N', 24.45, 4.5, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; const C = 0x6b4434; rohy([[19.5, 0, 4.4, -1], [22.8, 0, 4.4, -1], [26.1, 0, 4.4, -1], [29.4, 0, 4.4, -1], [0.3, 0, 3.8, -1], [29.4, 11, 4.4, 1], [19.5, 11, 4.4, 1]], C); },
});
