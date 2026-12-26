// Výčapy-Opatovce: svetloružová prízemná stanica so stredným štítom, bielymi nárožiami a okrúhlym okienkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vopatovce = blok({
  nazov: 'Výčapy-Opatovce', p: [180801707, 484129064], os: [0.37922, -0.92531], podlazia: 1,
  obrys: [[15.8, 7.5], [0.0, 7.5], [-0.0, 0.0], [15.8, -0.0]],
st: { OM: 0xdcc8b4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a463c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 3.6, lampy: 0,
  D: [[0, 15.8, 0.5, 7.5, 4, 's', { r: 2.4, w: 2.9, ow: [1.1, 1.5], k: [[3, 4], [12.5, 4]] }], [4.6, 11.2, 0, 7.5, 4.3, 'q', { r: 2.5, w: 2.8, ow: [1, 1.6] }]], T: [['N', 7.9, 3.9, 0, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[4.85, 0, 4.2, -1], [4.85, 7.5, 4.2, 1], [10.95, 0, 4.2, -1], [10.95, 7.5, 4.2, 1]], 0xe9e5da, 0.5); for (const [z, s] of [[0, -1], [7.5, 1]]) S.b.rod([7.9, F + 5.5, z + s * 0.02], [7.9, F + 5.5, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
