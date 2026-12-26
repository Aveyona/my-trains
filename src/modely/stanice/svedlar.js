// Švedlár: béžová prízemná stanica s hnedými nárožiami, nízkou červenou valbovou strechou a dreveným zádverím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const svedlar = blok({
  nazov: 'Švedlár', p: [207234838, 488055601], os: [-0.75437, -0.65645], podlazia: 1,
  obrys: [[0.2, 0.0], [8.6, 0.3], [8.6, 2.8], [13.8, 2.9], [13.7, 9.1], [8.4, 8.9], [8.5, 10.6], [-0.0, 10.6]],
st: { OM: 0xdccfb2, SOK: 0x7a5a4a, vs: 0.7, RAM: 0x57342a, KR: 0x9a4036, LEM: 0x57302a, DR: 0x57302a, KM: 0xb5a898 }, dl: 4.6,
  D: [[0, 8.6, 0, 10.6, 4.3, 'v', { r: 2.2, pe: 0.8, w: 2.7, ow: [1.1, 1.7], k: [[4.3, 5]] }], [8.5, 13.8, 2.8, 9, 3.3, 'p', { w: 2.6, c: 0x6b4a3a, dv: 3 }]], T: [['N', 4.3, 3.65, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 4.2, -1], [0.25, 10.6, 4.2, 1], [8.35, 0, 4.2, -1], [8.35, 10.6, 4.2, 1]], 0x7a4a3c, 0.5); },
});
