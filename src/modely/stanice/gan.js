// Gáň: svetlá poschodová stanica s vysokým štítom, pásmi nad oknami a hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const gan = blok({
  nazov: 'Gáň', p: [177230650, 482337290], os: [-0.10672, 0.99429], podlazia: 2,
  obrys: [[14.7, 13.3], [14.7, 0.0], [0.0, 0.0], [0.0, 13.3]],
st: { OM: 0xdcd4c0, SOK: 0x8a7a6a, vs: 0.7, RAM: 0x5a4a42, KR: 0x7c4a3e, LEM: 0x57342a, DR: 0x4a332a, KM: 0x9a5444 }, dl: 4.6,
  D: [[6, 14.7, 0, 13.3, 7.4, 'q', { r: 3.3, n: 2, w: 2.8, ow: [1.1, 1.8], on: { sam: 0xeae4d4 } }], [0, 6.1, 0.4, 12.6, 6.8, 's', { r: 3, n: 2, w: 2.7, ow: [1.1, 1.7], on: { sam: 0xeae4d4 }, k: [[2, 7]] }]], T: [['N', 10.35, 4.25, -0.03, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const z of [-0.06, 13.3]) kv(0, 14.7, 3.6, 3.8, z, z + 0.06, 0xeae4d4); },
});
