// Zlatno: ružová prízemná stanica s tehlovými nárožiami a zeleným štítom s názvom ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zlatno = blok({
  nazov: 'Zlatno', p: [198167995, 485133798], os: [0.45476, -0.89062], podlazia: 1,
  obrys: [[-0.0, 0.0], [10.3, 0.0], [10.4, 12.4], [0.0, 12.4]],
st: { OM: 0xd9a894, SOK: 0x8a7a70, vs: 0.6, RAM: 0xd9cba8, KR: 0x7e5044, LEM: 0x57302a, DR: 0xd2c08c, KM: 0x9a5040 }, dl: 4.6,
  D: [[0, 10.3, 0, 12.4, 4.4, 'q', { r: 3.4, w: 3, ow: [1.1, 1.8], dv: 2, on: { sam: 0xa85a48 }, cs: 0x8a8050, k: [[4, 6], [7, 6]] }]], T: [['N', 5.15, 5.0, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 4.300000000000001, -1], [0.25, 12.4, 4.300000000000001, 1], [10.05, 0, 4.300000000000001, -1], [10.05, 12.4, 4.300000000000001, 1]], 0xa85a48, 0.5); for (const [z, s] of [[0, -1], [12.4, 1]]) S.b.rod([5.15, F + 6.3, z + s * 0.02], [5.15, F + 6.3, z + s * 0.1], 0.4, 0xe6e0d0, 14); },
});
