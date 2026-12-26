// Šiatorská Bukovinka: svetlá zastávka s otvorenou čakárňou medzi pilastrami a vyšším obytným domom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sbukovinka = blok({
  nazov: 'Šiatorská Bukovinka', p: [198167384, 481857116], os: [-0.53396, -0.84551], podlazia: 1,
  obrys: [[-0.0, 10.9], [0.0, 2.5], [7.9, 2.5], [7.9, 0.0], [19.4, 0.0], [19.4, 4.3], [7.8, 4.3], [7.8, 10.9]],
st: { OM: 0xe0d8c8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x8a5a4a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 2, lampy: 0,
  D: [[7.8, 19.4, 0, 4.3, 3.7, 's', { r: 1.3, w: 2.9, ow: [1.1, 1.5], dv: 0 }], [0, 7.9, 2.5, 10.9, 4.4, 'q', { r: 2.7, w: 2.8, ow: [1, 1.6], k: [[4, 6]] }]], T: [['N', 13.6, 3.1, 0, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); kv(11.4, 15.8, 0.03, 2.7, -0.06, 0, 0x3a322e); for (const u of [11.3, 13.6, 15.9]) S.b.box(u, F + 1.4, -0.14, 0.4, 2.8, 0.2, 0xeae5d8); },
});
