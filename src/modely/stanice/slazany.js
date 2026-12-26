// Slažany: žltá prízemná stanica s červenohnedou stanovou strechou, pásmi a drevenou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const slazany = blok({
  nazov: 'Slažany', p: [183119255, 483796976], os: [-0.99984, -0.01780], podlazia: 1,
  obrys: [[0.0, -0.0], [13.8, -0.0], [13.7, 10.6], [5.4, 10.6], [5.4, 8.2], [0.0, 8.2]],
st: { OM: 0xe6c66c, SOK: 0x7a4438, vs: 0.6, RAM: 0x57443a, KR: 0xa05440, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[5.4, 13.8, 0, 10.6, 4.2, 'v', { r: 2.7, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[9, 5]] }], [0, 5.5, 0.6, 8.2, 3.5, 'p', { c: 0x6b3830, lem: 0x57302a }]], T: [['N', 9.6, 3.4, 0, 1.6]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const z of [-0.06, 10.6]) kv(5.4, 13.8, 3.8, 4.05, z, z + 0.06, 0x9a5040); },
});
