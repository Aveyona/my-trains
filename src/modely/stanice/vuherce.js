// Veľké Uherce: biela poschodová stanica s béžovými nárožiami, tmavým soklom a štítmi do dvoch strán.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vuherce = blok({
  nazov: 'Veľké Uherce', p: [184247011, 486253054], os: [0.90416, -0.42719], podlazia: 2,
  obrys: [[10.3, 12.2], [10.3, 11.7], [8.7, 11.7], [8.7, 12.1], [5.8, 12.1], [5.8, 11.7], [0.4, 11.6], [0.4, 10.5], [-0.0, 10.5], [0.0, 9.7], [0.5, 9.7], [0.4, 0.5], [10.8, 0.5], [10.8, 0.1], [13.0, 0.0], [13.0, 0.5], [14.0, 0.5], [14.0, 11.6], [13.1, 11.8], [13.2, 12.2]],
st: { OM: 0xe9e8e3, SOK: 0x57443e, vs: 0.8, RAM: 0x57382c, KR: 0x7a5448, LEM: 0x4a2f28, DR: 0x4a302a, KM: 0xa05a48 }, dl: 3.8,
  D: [[0, 9, 0.2, 12, 7, 'q', { r: 2.9, n: 2, w: 2.7, ow: [1, 1.7] }], [8.9, 14, 0.5, 11.6, 8.5, 's', { r: 2.7, n: 2, w: 2.4, ow: [1, 1.7], k: [[12, 6]] }]], T: [['N', 4.5, 4.05, 0.2, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0.2, 6.9, -1], [0.25, 12, 6.9, 1], [8.75, 0.2, 6.9, -1], [8.75, 12, 6.9, 1], [9.15, 0.5, 6.9, -1], [9.15, 11.6, 6.9, 1], [13.75, 0.5, 6.9, -1], [13.75, 11.6, 6.9, 1]], 0xcdbfa6, 0.5); },
});
