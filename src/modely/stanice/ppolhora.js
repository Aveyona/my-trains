// Pohronská Polhora: biela poschodová stanica s hnedočervenými nárožiami a šambránami a štítom ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ppolhora = blok({
  nazov: 'Pohronská Polhora', p: [197935182, 487582911], os: [0.79173, 0.61087], podlazia: 2,
  obrys: [[8.8, 11.3], [0.1, 11.3], [0.0, 0.0], [8.7, -0.0]],
st: { OM: 0xeceae6, SOK: 0x9a6a5a, vs: 0.7, RAM: 0x57342a, KR: 0x8e4a40, LEM: 0x57302a, DR: 0x57302a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 8.8, 0, 11.3, 6.9, 'q', { r: 3, n: 2, w: 2.6, ow: [1, 1.7], on: { sam: 0xb07a66 } }]], T: [['N', 4.4, 4.05, -0.03, 4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 6.800000000000001, -1], [0.25, 11.3, 6.800000000000001, 1], [8.55, 0, 6.800000000000001, -1], [8.55, 11.3, 6.800000000000001, 1]], 0xb07a66, 0.5); for (const [z, s] of [[0, -1], [11.3, 1]]) S.b.rod([4.4, F + 8.2, z + s * 0.02], [4.4, F + 8.2, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
