// Tešedíkovo: opustená prízemná stanica s tehlovým lemom štítu, zamrežovanými oknami a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const tesedikovo = blok({
  nazov: 'Tešedíkovo', p: [178562638, 481066457], os: [-0.51260, -0.85863], podlazia: 1,
  obrys: [[10.0, 19.1], [6.3, 19.1], [3.1, 19.1], [2.9, 10.1], [0.0, 10.1], [-0.0, 0.0], [10.0, 0.0]],
st: { OM: 0xd9d6cc, SOK: 0x9a8f82, vs: 0.6, RAM: 0x8a6a4a, KR: 0x74584c, LEM: 0x8a4a3c, DR: 0x9a6a3c, KM: 0x9a5444 }, dl: 4,
  D: [[0, 10, 0, 10.1, 4.4, 'q', { r: 3.4, w: 3, ow: [1, 1.7] }], [3, 10, 10, 19.1, 3.6, 's', { r: 1.8, w: 2.8 }]], T: [['N', 5, 4.4, 0, 3.4]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.3, 0, 4.300000000000001, -1], [0.3, 10.1, 4.300000000000001, 1], [9.7, 0, 4.300000000000001, -1], [9.7, 10.1, 4.300000000000001, 1]], 0xa85a48, 0.6); for (const [z, s] of [[0, -1], [10.1, 1]]) S.b.rod([5, F + 6.2, z + s * 0.02], [5, F + 6.2, z + s * 0.1], 0.36, 0x4a3a32, 14); },
});
