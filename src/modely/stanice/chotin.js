// Chotín: biela poschodová stanica s tehlovými nárožiami, štítom ku koľaji a presklenou prízemnou kanceláriou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const chotin = blok({
  nazov: 'Chotín', p: [181900334, 478087742], os: [0.09701, -0.99528], podlazia: 2,
  obrys: [[12.0, 14.9], [0.0, 14.9], [0.0, 0.0], [12.0, 0.0]],
st: { OM: 0xeae9e4, SOK: 0x8a5a4a, vs: 0.7, RAM: 0xb5663f, KR: 0xa05c40, LEM: 0x57342a, DR: 0x57302a, KM: 0xe0dcd2 }, dl: 4,
  D: [[0, 12, 1.8, 14.9, 7, 'q', { r: 3.6, n: 2, w: 3.6, ow: [1.2, 1.7], on: { sam: 0xa25a44 }, k: [[9.5, 6], [9.5, 10]] }], [0.3, 6.5, 0, 1.9, 3.1, 'p', { sk: 'NZ', w: 3, dv: 0, lh: 0.3 }]], T: [['N', 7.5, 4.3, 1.8, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 1.8, 6.9, -1], [0.25, 14.9, 6.9, 1], [11.75, 1.8, 6.9, -1], [11.75, 14.9, 6.9, 1]], 0xa25a44, 0.5); for (const [z, s] of [[1.8, -1], [14.9, 1]]) S.b.rod([6, F + 8.4, z + s * 0.02], [6, F + 8.4, z + s * 0.1], 0.4, 0x4a3a32, 14); },
});
