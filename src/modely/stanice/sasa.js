// Sása-Pliešovce: biela stanica so strmou hnedou strechou s vikiermi: poschodová časť a dlhé krídlo s dreveným podstienkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sasa = blok({
  nazov: 'Sása-Pliešovce', p: [191370245, 484277433], os: [-0.89151, -0.45299], podlazia: 2,
  obrys: [[-0.0, 0.0], [15.4, 0.0], [15.4, 11.4], [0.1, 11.6]],
st: { OM: 0xe6e3da, SOK: 0x9a948a, vs: 0.5, RAM: 0x57382c, KR: 0x6e4434, LEM: 0x57302a, DR: 0x57302a, KM: 0x5f4a42 }, dl: 5,
  D: [[0, 15.4, 0, 11.5, 6.6, 'v', { r: 4.6, pe: 0.8, n: 2, w: 3, ow: [1.1, 1.5], k: [[6, 6], [9.5, 6]] }], [-26, 0.1, 2.6, 11.6, 3.7, 'v', { r: 4, h1: 0.1, pe: 0.6, w: 3.2, ow: [1.3, 1.5], k: [[-15, 7]] }]], K: [[-22, 0, 0, 2.7, 3, 'p', { c: 0x6e4434, st: 0x6b3f30, k: 3.6, dy: 0.8 }]], T: [['N', -9, 2.7, -0.05, 4.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['V', 5.7, 4, 15.4, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const K = 0x8a4a34, W = 0x57382c, q = (...v) => { const [a, b, c, d, k] = v; S.b.quad(a, b, c, d, k); S.b.quad(d, c, b, a, k); }; for (const [x, z, y, w] of [[-6, 4.2, 5.2, 0.9], [-19, 4.2, 5.2, 0.9], [7.7, 1.4, 7.9, 1.1]]) { const h = y + w * 1.2, a = [x - w, F + y, z], b = [x + w, F + y, z], t = [x, F + h, z], u = [x, F + h, z + 2]; q(a, t, b, b, W); q([x - w - 0.15, F + y - 0.1, z - 0.15], [x, F + h + 0.1, z - 0.15], u, [x - w - 0.15, F + y - 0.1, z + 0.6], K); q([x + w + 0.15, F + y - 0.1, z - 0.15], [x, F + h + 0.1, z - 0.15], u, [x + w + 0.15, F + y - 0.1, z + 0.6], K); } },
});
