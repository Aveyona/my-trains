// Bystrany na Spiši: biela prízemná zastávka s hnedočervenými oknami a hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bystrany = blok({
  nazov: 'Bystrany na Spiši', p: [207674635, 489499790], os: [0.81010, 0.58629], podlazia: 1,
  obrys: [[13.0, 9.4], [6.7, 9.3], [6.7, 7.3], [0.8, 7.2], [0.0, 0.0], [12.5, 0.0]],
st: { OM: 0xe9e6de, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x8a3430, KR: 0x6b5046, LEM: 0x57342a, DR: 0x8a3430, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 12.7, 0, 7.3, 3.8, 's', { r: 2.3, w: 2.9, ow: [1.1, 1.5], k: [[4, 3.6], [8, 3.6]] }], [6.7, 13, 7.2, 9.4, 2.9, 'p', { w: 2.9, ow: [1.4, 1.3] }]], T: [['N', 6.3, 3.2, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
