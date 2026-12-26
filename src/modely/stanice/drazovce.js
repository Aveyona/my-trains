// Dražovce: žltá prízemná stanica s tehlovými pásmi, stanovou strechou a tmavou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const drazovce = blok({
  nazov: 'Dražovce', p: [180542794, 483578206], os: [-0.69474, 0.71926], podlazia: 1,
  obrys: [[-0.0, 2.5], [5.5, 2.5], [5.5, 0.0], [13.7, 0.1], [13.6, 10.1], [5.5, 10.1], [5.7, 7.6], [0.1, 7.6]],
st: { OM: 0xe4c678, SOK: 0x9a5040, vs: 0.6, RAM: 0x57443a, KR: 0x844c40, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 5, lampy: 0,
  D: [[5.5, 13.7, 0, 10.1, 4.2, 'v', { r: 2.5, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[8, 5], [11, 5]] }], [0, 5.6, 2.5, 7.6, 3.4, 's', { r: 1.4, w: 2.9, ow: [1.1, 1.5], c: 0x4a2f28, cs: 0x4a2f28 }]], T: [['N', 9.6, 3.4, 0, 2]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const z of [-0.06, 10.1]) kv(5.5, 13.7, 3.8, 4.05, z, z + 0.06, 0x9a4a3c); },
});
