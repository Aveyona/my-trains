// Fiľakovo: dlhá okrová poschodová budova s hnedou sedlovou strechou, malými oknami na poschodí a prístreškom po celej dĺžke.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const filakovo = blok({
  nazov: 'Fiľakovo', p: [198320818, 482666846], os: [0.39503, 0.91867], podlazia: 2,
  obrys: [[95.7, 11.7], [78.1, 11.7], [78.1, 14.2], [67.0, 14.2], [67.0, 11.7], [52.3, 11.7], [52.3, 12.7], [48.2, 12.7], [48.1, 11.7], [-0.0, 11.7], [0.0, -0.0], [95.7, -0.0]],
st: { OM: 0xdcb67c, SOK: 0x8a5a44, vs: 1.1, RAM: 0xe9e2d0, KR: 0x6b4638 }, dl: 4,
  D: [[0, 95.7, 0, 11.7, 7.2, 's', { r: 3.1, w: 3.3, ow: [1, 1.3], k: [[18, 5], [44, 6.6], [71, 5]] }], [48.1, 52.3, 11.7, 12.7, 4, 'p'], [67, 78.1, 11.7, 14.2, 7.9, 'p', { ow: [1.6, 1.8] }], [-21.5, -3.8, 0.9, 12.6, 4, 's', { r: 2.6, kr: 0xa04a38 }]],
  K: [[-1.6, 97.2, -3.2, 0, 3.4, 'p', { c: 0x5a4a42 }]], T: [['V', 5.8, 7.2, 95.7, 4.4], ['Z', 5.8, 7.2, 0, 4.4], ['S', 72.5, 7.2, 14.2, 5]],
});
