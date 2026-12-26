// Vrbovce: biela stanica s vysokou hnedou šindľovou strechou s vikiermi: poschodová budova a dlhé krídlo.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vrbovce = blok({
  nazov: 'Vrbovce', p: [175161699, 488246048], os: [-0.15367, 0.98812], podlazia: 2,
  obrys: [[0.0, 12.2], [-0.0, 0.0], [39.5, 0.0], [39.5, 8.8], [29.3, 8.8], [29.3, 11.5], [14.9, 11.5], [14.9, 12.2]],
st: { OM: 0xe6e3da, SOK: 0x8a7a68, vs: 0.6, RAM: 0x8a3a34, KR: 0x5c3f36, LEM: 0x4a2c26, DR: 0x8a3a34, KM: 0x8a5a4c }, dl: 3.8,
  D: [[0, 14.9, 0, 12.2, 6.8, 'v', { r: 5, pe: 0.8, n: 2, w: 2.9, ow: [1.3, 1.5], k: [[5, 6], [9, 6]] }], [14.8, 39.5, 0.8, 9.8, 3.7, 's', { r: 3.7, pe: 0.9, w: 3, ow: [1.3, 1.6], k: [[24, 6]] }]], T: [['N', 7.4, 4, 0, 3]],
  e: (S, { F }) => { const K = 0x5c3f36, W = 0x8a3a34; for (const [x, z, y, w] of [[20, 1.4, 4.6, 1], [27, 1.4, 4.6, 1], [34, 1.4, 4.6, 1], [7.4, 0.6, 7.7, 1.2]]) { const a = [x - w, F + y, z], b = [x + w, F + y, z], t = [x, F + y + w * 1.1, z], u = [x, F + y + w * 1.1, z + 2.6]; S.b.quad(a, t, b, b, W); S.b.quad(b, b, t, a, W); S.b.quad([x - w - 0.2, F + y - 0.15, z - 0.15], [x, F + y + w * 1.2, z - 0.15], [x, F + y + w * 1.2, z + 2.8], [x - w - 0.2, F + y - 0.15, z + 1.2], K); S.b.quad([x - w - 0.2, F + y - 0.15, z + 1.2], [x, F + y + w * 1.2, z + 2.8], [x, F + y + w * 1.2, z - 0.15], [x - w - 0.2, F + y - 0.15, z - 0.15], K); S.b.quad([x + w + 0.2, F + y - 0.15, z - 0.15], [x + w + 0.2, F + y - 0.15, z + 1.2], [x, F + y + w * 1.2, z + 2.8], [x, F + y + w * 1.2, z - 0.15], K); S.b.quad([x, F + y + w * 1.2, z - 0.15], [x, F + y + w * 1.2, z + 2.8], [x + w + 0.2, F + y - 0.15, z + 1.2], [x + w + 0.2, F + y - 0.15, z - 0.15], K); } },
});
