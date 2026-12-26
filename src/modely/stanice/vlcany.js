// Vlčany: svetlá prízemná stanica s tehlovými zubatými lemami štítu, červenými oknami a kosoštvorcom v štíte.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vlcany = blok({
  nazov: 'Vlčany', p: [179370715, 480301125], os: [-0.57493, -0.81820], podlazia: 1,
  obrys: [[0.0, 11.7], [-0.0, 0.0], [12.3, -0.0], [12.1, 11.5]],
st: { OM: 0xe6d9b8, SOK: 0x9a5a48, vs: 0.6, RAM: 0x8a3c34, KR: 0x7a5a4c, LEM: 0x6b342c, DR: 0x8a3c34, KM: 0x9a5444 }, dl: 4,
  D: [[0, 12.2, 0, 11.6, 4.5, 'q', { r: 3.5, w: 3.2, ow: [1.1, 1.8], on: { sam: 0x9a4a3c } }]], T: [['N', 6.1, 4.45, 0, 2.2]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 4.4, -1], [0.25, 11.6, 4.4, 1], [11.95, 0, 4.4, -1], [11.95, 11.6, 4.4, 1]], 0x9a4a3c, 0.5); for (const z of [-0.06, 11.66]) S.b.quad([6.1, F + 5.7, z], [6.6, F + 6.3, z], [6.1, F + 6.9, z], [5.6, F + 6.3, z], 0x7a3a30), S.b.quad([5.6, F + 6.3, z], [6.1, F + 6.9, z], [6.6, F + 6.3, z], [6.1, F + 5.7, z], 0x7a3a30); },
});
