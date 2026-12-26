// Radošina: oranžovobéžová poschodová stanica s hnedými nárožiami, okrúhlym oknom a názvom medzi podlažiami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const radosina = blok({
  nazov: 'Radošina', p: [179413847, 485464665], os: [0.63060, 0.77611], podlazia: 2,
  obrys: [[-0.0, 0.1], [8.5, 0.0], [8.6, 11.1], [0.0, 11.1]],
st: { OM: 0xe4b88c, SOK: 0x8a7a6e, vs: 0.6, RAM: 0x57342a, KR: 0x7e4e42, LEM: 0x57302a, DR: 0x57302a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 8.6, 0, 11.1, 6.9, 'q', { r: 3, n: 2, w: 2.5, ow: [0.9, 1.7], on: { sam: 0xb07850 }, k: [[6.5, 6]] }]], T: [['N', 4.3, 4.05, -0.03, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 6.800000000000001, -1], [0.25, 11.1, 6.800000000000001, 1], [8.35, 0, 6.800000000000001, -1], [8.35, 11.1, 6.800000000000001, 1]], 0xb07850, 0.5);   for (const z of [-0.06, 11.1]) kv(0, 8.6, 3.35, 3.5, z, z + 0.06, 0xb07850); for (const [z, s] of [[0, -1], [11.1, 1]]) S.b.rod([4.3, F + 8.1, z + s * 0.02], [4.3, F + 8.1, z + s * 0.1], 0.36, 0x4a3a32, 14); },
});
