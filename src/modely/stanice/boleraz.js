// Boleráz: žltá poschodová stanica so štítom ku koľaji, bielymi nárožiami a nízkou žltou prístavbou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const boleraz = blok({
  nazov: 'Boleráz', p: [174982660, 484701616], os: [0.45570, 0.89013], podlazia: 2,
  obrys: [[0.0, 0.0], [8.6, 0.0], [8.6, 2.5], [8.6, 8.2], [8.6, 10.9], [-0.0, 10.9]],
st: { OM: 0xe2bc62, SOK: 0x8a7a68, vs: 0.6, RAM: 0xeeece4, KR: 0x7a4a3c, LEM: 0x57342a, DR: 0x57342a, KM: 0x8a4438 }, dl: 4,
  D: [[0, 8.6, 0, 10.9, 6.9, 'q', { r: 2.9, n: 2, w: 2.6, ow: [1.1, 1.6], k: [[7, 8]] }], [-10, 0.1, 3, 8, 3.2, 'p', { w: 3, ow: [1.2, 1.2] }]], T: [['N', 4.3, 4.05, 0, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 6.8, -1], [8.35, 0, 6.8, -1], [0.25, 10.9, 6.8, 1], [8.35, 10.9, 6.8, 1]], 0xeeebe0, 0.45); },
});
