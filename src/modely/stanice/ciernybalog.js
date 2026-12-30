// Čierny Balog: stanica lesnej železnice ako vo filme Nevera po slovensky (1980). Biela prízemná budova so sivou strechou, na konci pultový prístrešok na drevených stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií a záberov z filmu. Výšky a strana od koľají sú odhad.
import { blok } from './bloky.js';

export const cierneBalog = blok({
  nazov: 'Čierny Balog', p: [196573083, 487462360], os: [-0.8347, -0.5511], podlazia: 1, obrys: [[0, 0], [25, 0], [25, 7.1], [0, 7.1]],
  st: { OM: 0xe9e4d6, SOK: 0x8d877c, vs: 0.55, RAM: 0xb9b2a2, KR: 0x8b8982, LEM: 0x57524a, DR: 0x5c4a39, KM: 0x9a9184 }, dl: 2.4, lampy: 1,
  D: [[0, 25, 0, 7.1, 4, 's', { r: 3.4, pe: 0.7, w: 2.9, ow: [1, 1.5], dv: 4, k: [[7], [17.5]] }]], K: [[-7.5, 5.5, -2.1, 3.2, 3, 'p', { c: 0x6f6c66, st: 0x5b5044, k: 3.2, dy: 0.5, pod: 0x6b6154 }]], T: [['N', 14.5, 3.2, 0, 3.4, undefined, { bg: '#e8e4d8', fg: '#2c2a27' }]],
});
