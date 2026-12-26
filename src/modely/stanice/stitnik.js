// Štítnik: sivá poschodová stanica so štítom ku koľaji, červenými dverami a hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const stitnik = blok({
  nazov: 'Štítnik', p: [203625452, 486688461], os: [0.40481, 0.91440], podlazia: 2,
  obrys: [[8.7, 0.0], [8.4, 11.3], [0.0, 10.9], [0.3, 0.0]],
st: { OM: 0xb9b4a8, SOK: 0x857f74, vs: 0.6, RAM: 0x57443a, KR: 0x6f5448, LEM: 0x57382c, DR: 0x8a3a34, KM: 0x8a5a4c }, dl: 4,
  D: [[0.2, 8.6, 0, 11.1, 6.8, 'q', { r: 2.9, n: 2, w: 2.5, ow: [0.9, 1.5], k: [[6, 6]] }]], T: [['N', 4.4, 4.05, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
