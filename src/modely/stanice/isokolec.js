// Ipeľský Sokolec: biela stanica so žltými nárožiami, poschodovým štítom a prízemnou časťou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const isokolec = blok({
  nazov: 'Ipeľský Sokolec', p: [188023667, 480239005], os: [-0.15594, 0.98777], podlazia: 2,
  obrys: [[15.8, 0.0], [15.8, 9.2], [0.0, 9.1], [-0.0, 0.0]],
st: { OM: 0xe6e4de, SOK: 0x8a857c, vs: 0.6, RAM: 0xb5b0a4, KR: 0x6b4a40, LEM: 0x4a332c, DR: 0x3a302c, KM: 0x9a4a3a }, dl: 2.4,
  D: [[0, 15.8, 0.5, 9.2, 4.6, 's', { r: 2.8, w: 2.8, ow: [1, 1.8], k: [[4, 5], [7, 5]] }]], Q: [[7.4, 15.4, 'N', 6.6, 2.5, 5, { n: 2, m: 3 }], [7.4, 15.4, 'S', 6.6, 2.5, 5, { n: 2, m: 3 }]], T: [['N', 11.4, 4.1, -0.25, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0.5, 4.5, -1], [0.25, 9.2, 4.5, 1], [15.55, 0.5, 4.5, -1], [15.55, 9.2, 4.5, 1]], 0xdcb452, 0.5); rohy([[7.7, -0.25, 6.4, -1], [15.1, -0.25, 6.4, -1]], 0xdcb452); },
});
