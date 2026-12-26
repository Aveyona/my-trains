// Turček: poschodová stanica z červených tehál s hnedou strechou v horskom svahu.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const turcek = blok({
  nazov: 'Turček', p: [189177942, 487592746], os: [-0.91103, -0.41233], podlazia: 2,
  obrys: [[16.6, 7.1], [0.0, 6.8], [0.0, 0.0], [16.6, 0.0]],
st: { OM: 0xc4785a, SOK: 0x8a8478, vs: 0.6, RAM: 0xd9d4c8, KR: 0x6b4c42, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 1.8, lampy: 0,
  D: [[0, 16.6, 0, 7, 6.6, 's', { r: 2.4, w: 2.9, ow: [1.1, 1.5], n: 2, dv: 3, on: { sam: 0x9a4a36 } }]], T: [['N', 8.3, 3.7, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const z of [-0.06, 7]) kv(0, 16.6, 3.35, 3.55, z, z + 0.06, 0x9a4a36); },
});
