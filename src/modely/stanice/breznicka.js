// Breznička: oranžová poschodová stanica s tehlovými nárožiami a šambránami, štítom ku koľaji a okrúhlym oknom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const breznicka = blok({
  nazov: 'Breznička', p: [197399354, 484231288], os: [0.61466, -0.78879], podlazia: 2,
  obrys: [[0.0, 0.0], [9.3, 0.0], [9.3, 11.9], [0.0, 11.9]],
st: { OM: 0xe2ab86, SOK: 0x8a7a70, vs: 0.6, RAM: 0xd9cdb8, KR: 0x864a3c, LEM: 0x4a2f28, DR: 0xc9bfa8, KM: 0x9a5040 }, dl: 4,
  D: [[0, 9.3, 0, 11.9, 6.9, 'q', { r: 3.1, n: 2, w: 2.7, ow: [1, 1.7], on: { sam: 0x7a3c34 }, k: [[7.5, 4]] }]], T: [['N', 4.65, 4.05, -0.03, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 6.800000000000001, -1], [0.25, 11.9, 6.800000000000001, 1], [9.05, 0, 6.800000000000001, -1], [9.05, 11.9, 6.800000000000001, 1]], 0x7a3c34, 0.5);   for (const z of [-0.06, 11.9]) kv(0, 9.3, 3.5, 3.65, z, z + 0.06, 0x7a3c34); for (const [z, s] of [[0, -1], [11.9, 1]]) S.b.rod([4.65, F + 8.1, z + s * 0.02], [4.65, F + 8.1, z + s * 0.1], 0.42, 0x4a3a32, 14); },
});
