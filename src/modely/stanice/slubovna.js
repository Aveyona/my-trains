// Stará Ľubovňa: sivobiela budova s plochou strechou: vysoká zasklená hala, poschodová časť a dlhé prestrešenie.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const slubovna = blok({
  nazov: 'Stará Ľubovňa', p: [206804007, 493081144], os: [0.98381, -0.17919], podlazia: 2,
  skryte: [[-40.5, -143.1]],
  obrys: [[0.0, 0.0], [18.6, 0.0], [18.6, 16.4], [6.1, 16.4], [6.1, 17.0], [0.0, 17.0]],
st: { OM: 0xd9d9d4, SOK: 0x8a8a86, RAM: 0xb5bab8, LEM: 0x6b6d6c, DR: 0x4a5054 }, dl: 10,
  D: [[-18.3, 18.6, 0.6, 16.6, 7.6, 'p', { sk: 'S', w: 2.6, k: [[-6, 6], [-3, 6]] }], [-34.3, -18.3, 0.1, 13, 6.8, 'p', { w: 2.8 }], [18.6, 26.8, 0, 11, 4.2, 'p']],
  K: [[-14, 27, -4, 0, 3.7, 'k', { l: 0xa9aaa6, pod: 0x8f908c, st: 0x8f8f8a, zs: -3, k: 5.6, h: 0.5 }]], T: [['N', 0, 6.9, 0.6, 6], ['S', 0, 7.1, 16.6, 6]],
});
