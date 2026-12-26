// Gbely: svetložltá stanica s bielymi nárožiami, tmavou strechou a stredným štítom ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const gbely = blok({
  nazov: 'Gbely', p: [170911385, 487234040], os: [0.36888, -0.92948], podlazia: 2,
  skryte: [[-122.3, -55.8], [-141.3, -86.4]],
  obrys: [[0.0, 10.2], [-0.0, 0.8], [5.2, 0.8], [5.2, 0.0], [9.3, 0.0], [9.3, 0.9], [25.2, 0.9], [25.2, 10.3], [9.0, 10.3], [9.0, 11.2], [5.8, 11.2], [5.8, 10.2]],
st: { OM: 0xeadcae, SOK: 0x8f8a7c, vs: 0.7, RAM: 0xeeeee8, KR: 0x45403e, LEM: 0x4a2f28, DR: 0x57342a, KM: 0x9a5444 }, dl: 1.6,
  D: [[0, 25.2, 0.8, 10.3, 5, 's', { r: 3.4, pr: 0.7, w: 3.2, ow: [1.1, 1.8], n: 1, k: [[20, 6]] }]], Q: [[3, 12, 'N', 6.6, 3, 6, { n: 2, m: 3 }], [3, 12, 'S', 6.6, 3, 6, { n: 2, m: 3 }]], T: [['N', 7.5, 4.15, 0.05, 2.4]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0.8, 4.9, -1], [24.95, 0.8, 4.9, -1], [3.25, 0.05, 6.5, -1], [11.75, 0.05, 6.5, -1], [0.25, 10.3, 4.9, 1], [24.95, 10.3, 4.9, 1]], 0xf2f0ea, 0.45); },
});
