// Trenčín-Zlatovce: stará béžová poschodová budova s kruhovým oknom v štíte, nižšou časťou a kôlňou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zlatovce = blok({
  nazov: 'Trenčín-Zlatovce', p: [180221423, 489004804], os: [0.99983, -0.01852], podlazia: 2,
  obrys: [[0.0, 5.4], [13.9, 5.2], [13.9, 11.5], [27.0, 11.8], [35.4, 12.0], [51.6, 12.2], [51.9, 0.3], [35.6, 0.0], [0.1, 0.0]],
st: { OM: 0xd6cdba, SOK: 0x8a8274, vs: 0.9, RAM: 0xe3ded0, KR: 0x7a5a4c, LEM: 0x57403a }, dl: 7.8,
  D: [[13.9, 36, 0, 11.8, 8.4, 's', { r: 3.9, w: 2.8, k: [[22, 7], [30, 5]] }], [36, 51.8, 0.1, 12.1, 4, 's', { r: 3 }], [0, 13.9, 0, 5.3, 3.4, 's', { r: 1.8, w: 4 }]], T: [['Z', 5.9, 8.7, 13.9, 4, 'ZLATOVCE', { bg: '#e9e6dc', fg: '#2f2c28' }], ['N', 25, 4.4, 0, 5]],
  e: (S, { F }) => { S.b.rod([13.86, F + 8.7, 5.9], [13.76, F + 8.7, 5.9], 0.5, 0x33383a, 14); },
});
