// Ľubotín: biela stanica s vysokým štítom ku koľaji a hnedosivou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lubotin = blok({
  nazov: 'Ľubotín', p: [208738620, 492620710], os: [-0.40907, -0.91250], podlazia: 1,
  obrys: [[10.9, 21.9], [0.0, 21.9], [0.1, -0.0], [11.0, -0.0]],
st: { OM: 0xe9e8e4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x5f5650, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4,
  D: [[0, 10.9, 0, 21.9, 4.6, 'q', { r: 3.2, w: 2.8, ow: [1, 1.6], k: [[5, 8], [5, 15]] }]], T: [['N', 5.45, 4.35, 0, 1.9, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); kv(4.95, 5.95, 5.6, 6.6, -0.06, 0, 0x4a4038); },
});
