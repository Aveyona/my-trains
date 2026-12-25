// Nitra: béžová poschodová budova s hnedou sedlovou strechou, stredným štítom s kruhovým oknom a červeným prístreškom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nitra = blok({
  nazov: 'Nitra', p: [180794530, 483011557], os: [-0.10284, -0.99470], podlazia: 2,
  obrys: [[0.0, 18.5], [0.0, -0.0], [59.5, -0.0], [59.5, 2.2], [75.6, 2.2], [75.6, 16.4], [49.0, 16.4], [48.9, 18.1], [38.5, 18.1], [38.5, 16.8], [37.5, 16.8], [10.3, 16.8], [10.3, 18.5]],
st: { OM: 0xd9c4a0, SOK: 0x8a7a68, vs: 1, RAM: 0x5a4a40, KR: 0x7a4c3c, LEM: 0x5a3428 }, dl: 2.6,
  D: [[0, 59.5, 0, 16.8, 7.6, 's', { r: 3.6, w: 3.2, k: [[14, 6], [50, 11]] }], [59.5, 75.6, 2.2, 16.4, 4.3, 's', { r: 3 }]],
  Q: [[24, 36, 'N', 7.8, 3.6], [0.4, 10.2, 'S', 7.8, 3.2], [37.5, 49, 'S', 7.8, 3.6]], K: [[0, 60, -2.3, 0, 3.4, 'p', { c: 0x8f3f34, st: 0x6b3a30, k: 3.8 }]], T: [['N', 12, 4.5, 0, 3.4], ['S', 43.3, 4.5, 17.55, 3.4]],
});
