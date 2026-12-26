// Dvorníky: biela zastávka s hnedou stanovou strechou a krytým vchodom so stĺpmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dvornikyh = blok({
  nazov: 'Dvorníky', p: [189238616, 481991495], os: [-0.72391, 0.68990], podlazia: 1,
  obrys: [[8.3, 6.3], [1.7, 6.5], [1.6, 5.8], [0.1, 5.8], [-0.0, 1.9], [1.6, 1.8], [1.5, 0.0], [13.2, 0.0], [12.8, 0.5]],
st: { OM: 0xe6e3da, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5e50, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 13, 1.7, 6.4, 3.7, 'v', { r: 2.2, pe: 0.7, w: 2.9, ow: [1.1, 1.5] }]], K: [[6, 13, -0.1, 1.8, 3, 'p', { c: 0x7a5e50, st: 0xe6e3da, k: 2.3, dy: 0.4 }]], T: [['N', 5, 3.2, 1.7, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
