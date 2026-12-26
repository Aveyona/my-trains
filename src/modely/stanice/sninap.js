// Snina predmestie: krémová zastávka s hrubým dreveným lemom šikmej strechy.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sninap = blok({
  nazov: 'Snina predmestie', p: [221357276, 489907529], os: [-0.92206, 0.38706], podlazia: 1,
  obrys: [[11.8, 6.8], [11.7, 0.0], [0.0, -0.0], [0.0, 6.8]],
st: { OM: 0xdedbcf, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x574840, DR: 0x57342a, KM: 0x9a5444 }, dl: 1.6, lampy: 0,
  D: [[0, 11.8, 0, 6.8, 3.6, 'p', { w: 3.6, ow: [1.4, 1], dv: 2, lh: 0.9, pe: 0.5, lem: 0x574840 }]], T: [['N', 4, 2.75, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
