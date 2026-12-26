// Siladice: biela poschodová stanica s tmavohnedými nárožiami, štítom a vedľajšou časťou so zelenou tabuľou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const siladice = blok({
  nazov: 'Siladice', p: [177377260, 483724607], os: [0.40948, -0.91232], podlazia: 2,
  obrys: [[6.5, 11.8], [6.5, 11.5], [0.2, 11.5], [0.0, 0.0], [6.5, 0.3], [6.5, 0.1], [13.3, 0.2], [13.5, 12.0]],
st: { OM: 0xeaeae8, SOK: 0x57342c, vs: 0.7, RAM: 0x57302a, KR: 0x57504c, LEM: 0x4a2c26, DR: 0x57302a, KM: 0x9a5444 }, dl: 4.4,
  D: [[6.5, 13.4, 0.1, 11.9, 7.1, 'q', { r: 2.8, n: 2, w: 2.8, ow: [1, 1.8], k: [[8, 7]] }], [0, 6.6, 0.3, 11.5, 6.8, 's', { r: 2.7, n: 2, w: 2.8, ow: [1, 1.7], k: [[3, 6]] }]], T: [['N', 3.3, 4.1, 0.3, 2, undefined, { bg: '#2f6a4a', fg: '#ffffff' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[6.75, 0.1, 7.0, -1], [6.75, 11.9, 7.0, 1], [13.15, 0.1, 7.0, -1], [13.15, 11.9, 7.0, 1]], 0x57342c, 0.5); rohy([[0.3, 0.3, 6.7, -1], [0.3, 11.5, 6.7, 1]], 0x57342c, 0.5); },
});
