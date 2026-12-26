// Maňa: bledoružová poschodová stanica s bielymi nárožiami, štítom ku koľaji a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const mana = blok({
  nazov: 'Maňa', p: [182707159, 481556897], os: [0.36375, -0.93149], podlazia: 2,
  obrys: [[8.6, 11.2], [0.0, 11.2], [0.0, 0.0], [8.7, 0.0]],
st: { OM: 0xead2b8, SOK: 0x8a7a70, vs: 0.7, RAM: 0x4a3a36, KR: 0x9a5240, LEM: 0x57342a, DR: 0x4a332c, KM: 0xa05a48 }, dl: 4.4,
  D: [[0, 8.7, 0, 11.2, 6.9, 'q', { r: 2.9, n: 2, w: 2.6, ow: [1, 1.7], k: [[6.5, 6], [6.5, 9]] }]], T: [['N', 5.6, 4.3, -0.03, 1.8]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 6.800000000000001, -1], [0.25, 11.2, 6.800000000000001, 1], [8.45, 0, 6.800000000000001, -1], [8.45, 11.2, 6.800000000000001, 1]], 0xeeeae2, 0.5);   for (const z of [-0.06, 11.2]) kv(0, 8.7, 3.4, 3.65, z, z + 0.06, 0xeeeae2); },
});
