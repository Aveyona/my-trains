// Nálepkovo: krémová poschodová stanica s červenými lemami okien, hnedou valbovou strechou a nízkou prístavbou s červenými stĺpikmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nalepkovo = blok({
  nazov: 'Nálepkovo', p: [206302739, 488385032], os: [-0.98818, -0.15327], podlazia: 2,
  obrys: [[0.7, 11.7], [0.0, 0.0], [16.9, 0.0], [17.5, 9.2], [12.5, 9.5], [12.4, 11.8]],
st: { OM: 0xe6dcc4, SOK: 0xa8a090, vs: 0.6, RAM: 0xa03a34, KR: 0x7a5648, LEM: 0x8a3230, DR: 0x8a302c, KM: 0x8a4a3c }, dl: 8,
  D: [[0, 12.4, 0, 11.7, 7, 'v', { r: 2.8, w: 2.8, k: [[5, 5], [8, 7]] }], [12.4, 17.2, 2.4, 9.3, 3.6, 's', { r: 2, kr: 0xa04038, w: 2.6 }], [22.4, 29.2, 0.7, 8, 3.5, 'v', { r: 2, w: 2.6, n: 1 }]], K: [[12.4, 17.2, 0.1, 2.5, 3.1, 'p', { c: 0xa04038, st: 0xa03a34, k: 2.4, dy: 0.5 }]], T: [['N', 6.2, 3.75, 0, 4.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const y of [0.62, 3.4, 6.85]) S.b.box(6.2, F + y, -0.02, 12.4, 0.1, 0.04, 0xa03a34); },
});
