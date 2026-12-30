// Neded: ružovobiela poschodová stanica s hnedočerveným orámovaním okien a štítom ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const neded = blok({
  nazov: 'Neded', p: [179600000, 480165376], os: [-0.74438, -0.66776], podlazia: 2,
  obrys: [[0.0, 12.9], [0.0, 0.0], [8.3, 0.0], [8.3, 12.9]],
st: { OM: 0xe0cfc4, SOK: 0x7a3c34, vs: 0.7, RAM: 0x57342a, KR: 0x7e4a3e, LEM: 0x4a2c26, DR: 0x57302a, KM: 0x9a5444 }, dl: 4.8,
  D: [[0, 8.3, 0, 12.9, 9.4, 'q', { r: 1.7, n: 2, w: 2.5, ow: [1, 1.8], on: { sam: 0x8a4438 } }]], T: [['N', 4.15, 4.05, -0.03, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 6.9, -1], [0.25, 12.9, 6.9, 1], [8.05, 0, 6.9, -1], [8.05, 12.9, 6.9, 1]], 0x8a4438, 0.5);   for (const z of [-0.06, 12.9]) kv(0, 8.3, 3.4, 3.6, z, z + 0.06, 0x8a4438); },
});
