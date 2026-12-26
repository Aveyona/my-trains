// Preseľany nad Nitrou zastávka: krémová prízemná zastávka s hnedou stanovou strechou a krytým vchodom so stĺpmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const preselanynz = blok({
  nazov: 'Preseľany nad Nitrou zastávka', p: [180935189, 484483754], os: [0.06866, -0.99764], podlazia: 1,
  obrys: [[0.0, 10.4], [0.0, 0.0], [14.4, 0.1], [14.4, 10.4]],
st: { OM: 0xe6dfc4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5e50, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 14.4, 1.6, 10.4, 4, 'v', { r: 3, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[7, 6]] }]], K: [[0, 8, 0, 1.7, 3.1, 'p', { c: 0x7a5e50, st: 0xe6dfc4, k: 2.6, dy: 0.4 }]], T: [['N', 10.5, 3.35, 1.6, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
