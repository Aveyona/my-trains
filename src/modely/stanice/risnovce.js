// Rišňovce: biela poschodová stanica so širokým štítom ku koľaji a tmavohnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const risnovce = blok({
  nazov: 'Rišňovce', p: [178901398, 483730102], os: [0.80247, 0.59669], podlazia: 2,
  obrys: [[0.0, 11.9], [10.0, 11.9], [10.0, 9.6], [15.3, 9.6], [15.3, 0.0], [0.0, -0.0]],
st: { OM: 0xe6e4df, SOK: 0x57504a, vs: 0.7, RAM: 0x6b5a4c, KR: 0x5c3a32, LEM: 0x4a2c26, DR: 0x4a302a, KM: 0x8a4a3c }, dl: 3.8,
  D: [[0, 15.3, 0, 10, 6.8, 'q', { r: 4.3, n: 2, w: 3.7, ow: [1.4, 1.5], k: [[4, 5], [11, 6]] }], [0, 10, 9.9, 11.9, 3.2, 'p', { w: 3 }]], T: [['N', 7.6, 4.05, 0, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['V', 5, 5.6, 15.3, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
