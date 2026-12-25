// Revúca: malá sivobiela poschodová budova s hnedou strechou, štítom ku koľajam a drevenou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const revuca = blok({
  nazov: 'Revúca', p: [201147498, 486775203], os: [-0.95094, -0.30936], podlazia: 2,
  obrys: [[5.0, 10.8], [5.0, 8.0], [0.0, 8.0], [0.1, 0.0], [13.8, 0.0], [13.6, 11.1]],
st: { OM: 0xdcdad2, SOK: 0x8a867c, vs: 0.9, RAM: 0x5f4a40, KR: 0x7a4438, LEM: 0x4a2c24 }, dl: 5.1,
  D: [[0, 13.7, 0, 8, 7, 's', { r: 3.4, w: 2.4, k: [[4, 4]] }], [5, 13.6, 8, 10.9, 5, 'p']],
  Q: [[5.6, 13.4, 'N', 7.2, 3.6, 5, { m: 3 }]], K: [[0.2, 13.6, -3.6, 0, 3.2, 'p', { c: 0x6a4438, k: 3.2 }]], T: [['N', 7, 3, -3.6, 3], ['Z', 4, 4.8, 0, 3]],
});
