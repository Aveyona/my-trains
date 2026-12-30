// Hlohovec: biela stanica s hnedou strechou: poschodový stred so štítmi na obe strany a prízemné krídla.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hlohovec = blok({
  nazov: 'Hlohovec', p: [178066356, 484333952], os: [0.72503, 0.68872], podlazia: 2,
  obrys: [[32.9, 8.2], [32.9, 11.1], [24.2, 11.1], [24.2, 8.0], [0.0, 8.0], [0.0, 5.3], [0.0, 0.0], [16.9, -0.0], [24.0, 0.0], [44.2, 0.0], [46.5, 0.0], [46.5, 8.2]],
st: { OM: 0xeae9e4, SOK: 0x57443c, vs: 0.8, RAM: 0x57443a, KR: 0x6b4438, LEM: 0x4a2f28, DR: 0x4a302a, KM: 0x9a4a3a }, dl: 4,
  D: [[20, 37, 0, 8.4, 8.2, 's', { r: 2.7, n: 2, w: 2.8, ow: [1, 1.7], k: [[22, 4], [35, 4]] }], [0, 20.1, 0, 8, 4.2, 's', { r: 2.7, w: 3, ow: [1.2, 1.6], k: [[8, 4], [16, 4]] }], [36.9, 46.5, 0, 8.2, 4.2, 's', { r: 2.7, w: 3, ow: [1.2, 1.6] }]], Q: [[24.2, 32.9, 'N', 7, 3.1, 5, { n: 2, m: 3 }], [24.2, 32.9, 'S', 7, 3.1, 5, { n: 2, m: 3 }]], T: [['N', 28.5, 4.1, -0.75, 3.4], ['S', 28.5, 4.1, 9.15, 3.4]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const x of [0.6, 3.2]) kv(x, x + 2, 0.03, 2.8, 7.98, 8.06, 0x3a332e); },
});
