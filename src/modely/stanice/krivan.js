// Kriváň: biela poschodová budova s červenohnedou strechou a verandou na svetlých stĺpikoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const krivan = blok({
  nazov: 'Kriváň', p: [194458457, 485286992], os: [-0.98471, 0.17419], podlazia: 2,
  skryte: [[36.5, -38.9]],
  obrys: [[0.0, 14.6], [0.0, 3.1], [5.5, 3.1], [5.5, -0.0], [25.4, 0.0], [25.4, 14.6]],
st: { OM: 0xe6e0d2, SOK: 0x8a867c, vs: 0.9, RAM: 0x6b4a3c, KR: 0x8f4236, LEM: 0x57261f }, dl: 1.6,
  D: [[0, 25.4, 3.1, 14.6, 7, 's', { r: 3, w: 2.7, k: [[18, 8]] }]], K: [[5.5, 25.4, 0, 3.1, 3.2, 'p', { c: 0x8f4236, st: 0xb9a690, k: 3.6 }]], T: [['N', 15, 4.75, 3.1, 4], ['Z', 8.8, 5, 0, 3.6]],
  e: (S, { F }) => { for (const [x, d] of [[-0.02, 'Z'], [25.42, 'V']]) S.okno(d, x, 8.85, F + 8.5, 0.9, 0.9, { n: 1, p: 0, par: 0 }); },
});
