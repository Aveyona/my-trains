// Čakajovce: ružová prízemná stanica s hnedou strechou, štítom s názvom a malou strieškou nad vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cakajovce = blok({
  nazov: 'Čakajovce', p: [180361957, 483724843], os: [0.53293, -0.84616], podlazia: 1,
  obrys: [[0.0, 7.3], [0.0, 0.0], [14.4, 0.0], [14.5, 7.3]],
st: { OM: 0xdfb0a2, SOK: 0x8a7a74, vs: 0.6, RAM: 0x57382c, KR: 0x704a40, LEM: 0x57302a, DR: 0x4a302a, KM: 0xb5684a }, dl: 2.6,
  D: [[7.2, 14.4, 0, 7.3, 4.2, 'q', { r: 2.4, w: 2.6, ow: [1.1, 1.5] }], [0, 7.3, 0.2, 7.2, 3.9, 's', { r: 2.1, w: 2.6, ow: [1.1, 1.5], k: [[4, 3.7]] }]], T: [['N', 10.8, 3.95, 0, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); kv(9.4, 12.2, 3, 3.12, -1, 0, 0x57504a); },
});
