// Brezová pod Bradlom: žltá poschodová konečná stanica s hnedými nárožiami a štítom s kruhovým oknom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const brezovapb = blok({
  nazov: 'Brezová pod Bradlom', p: [175307671, 486518401], os: [-1.00000, -0.00000], podlazia: 2,
  obrys: [[9.3, 13.0], [0.0, 13.0], [-0.0, 0.0], [9.3, -0.0]],
st: { OM: 0xe6c674, SOK: 0x7a3c34, vs: 0.7, RAM: 0x57342a, KR: 0x9a5444, LEM: 0x57302a, DR: 0x57302a, KM: 0x9a5444 }, dl: 2.2,
  D: [[0, 9.3, 0, 13, 7, 'q', { r: 3, n: 2, w: 2.7, ow: [1, 1.8], on: { sam: 0x8a4a3c }, k: [[7, 8]] }]], T: [['N', 4.65, 4.05, -0.03, 4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 6.9, -1], [0.25, 13, 6.9, 1], [9.05, 0, 6.9, -1], [9.05, 13, 6.9, 1]], 0x7a3c34, 0.5); for (const [z, s] of [[0, -1], [13, 1]]) S.b.rod([4.65, F + 8.3, z + s * 0.02], [4.65, F + 8.3, z + s * 0.1], 0.36, 0x4a3a32, 14); },
});
