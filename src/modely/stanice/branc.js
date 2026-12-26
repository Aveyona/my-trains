// Branč: biela prízemná stanica so žltým lemovaním, štítom a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const branc = blok({
  nazov: 'Branč', p: [181373610, 482072357], os: [-0.41461, -0.91000], podlazia: 1,
  obrys: [[11.4, 8.7], [12.6, 8.7], [12.6, 12.0], [9.2, 12.0], [9.2, 9.1], [2.8, 9.1], [2.8, 3.6], [0.0, 3.5], [0.0, -0.0], [11.4, -0.0]],
st: { OM: 0xeceae2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57423a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[2.8, 10.2, 0, 9.1, 4.2, 'q', { r: 2.4, w: 2.8, ow: [1, 1.6], k: [[9, 6]] }], [0, 2.9, 0.2, 3.6, 3.3, 's', { r: 1, w: 2.9, ow: [1.1, 1.5] }], [10.1, 12.6, 0.4, 9, 3.4, 's', { r: 1.8, w: 2.9, ow: [1.1, 1.5] }]], T: [['N', 6.5, 3.95, 0, 1.8]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[3.05, 0, 4.1000000000000005, -1], [3.05, 9.1, 4.1000000000000005, 1], [9.95, 0, 4.1000000000000005, -1], [9.95, 9.1, 4.1000000000000005, 1]], 0xdcae4a, 0.5); },
});
