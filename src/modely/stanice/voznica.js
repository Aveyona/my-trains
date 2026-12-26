// Voznica: biela prízemná zastávka s tmavými nárožiami a hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const voznica = blok({
  nazov: 'Voznica', p: [186913283, 484596728], os: [-0.13315, 0.99110], podlazia: 1,
  obrys: [[7.2, 13.3], [0.0, 13.3], [0.0, -0.0], [7.1, 0.8]],
st: { OM: 0xe9e8e4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b4e46, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 7.2, 0.4, 13.3, 3.9, 'q', { r: 2.2, w: 2.8, ow: [1, 1.6], k: [[3.6, 7]] }]], T: [['N', 3.6, 3.7, 0.4, 1.5, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0.4, 3.8, -1], [0.25, 13.3, 3.8, 1], [6.95, 0.4, 3.8, -1], [6.95, 13.3, 3.8, 1]], 0x4a3a3c, 0.5); },
});
