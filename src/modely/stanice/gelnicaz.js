// Gelnica zastávka: žltá prízemná zastávka s červenými pásmi a plechovou stanovou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const gelnicaz = blok({
  nazov: 'Gelnica zastávka', p: [209195233, 488218026], os: [-0.26537, -0.96415], podlazia: 1,
  obrys: [[11.6, -0.0], [10.9, 10.9], [5.7, 10.1], [5.4, 8.6], [0.1, 7.1], [0.0, 0.0]],
st: { OM: 0xe6b868, SOK: 0x8a3a34, vs: 0.6, RAM: 0x57443a, KR: 0xa3a6a8, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[4, 11.4, 0, 10.2, 4.1, 'v', { r: 2.1, pe: 0.7, w: 2.9, ow: [1.1, 1.5] }], [0, 4.1, 0, 7.2, 3.4, 'p', { w: 2.9, ow: [1.4, 1.3] }]], T: [['N', 7.7, 3.35, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const z of [-0.06, 10.2]) kv(4, 11.4, 3.7, 3.95, z, z + 0.06, 0x9a3a34); },
});
