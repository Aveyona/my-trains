// Bzovík: béžová nízka zastávka so sivou strechou a otvorenou čakárňou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bzovik = blok({
  nazov: 'Bzovík', p: [190594196, 483255202], os: [0.26758, -0.96354], podlazia: 1,
  obrys: [[15.4, 6.7], [12.2, 6.7], [0.0, 6.7], [0.0, 2.5], [2.0, 2.5], [2.0, -0.0], [21.3, 0.0], [21.3, 6.7]],
st: { OM: 0xe4dcc6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7e685c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[2, 21.3, 0, 6.7, 3.5, 's', { r: 1.9, w: 2.9, ow: [1.1, 1.5], bez: '', k: [[15, 3.5]] }], [0, 2.1, 2.5, 6.7, 3, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 0 }]], T: [['N', 8, 2.95, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); kv(16, 20.5, 0.03, 2.5, -0.06, 0, 0x4a4038); },
});
