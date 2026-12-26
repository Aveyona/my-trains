// Horné Srnie: béžová stanica s červenohnedými stĺpmi podlubia, nízkou strechou a veľkým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hsrnie = blok({
  nazov: 'Horné Srnie', p: [180996741, 489974315], os: [-0.75804, -0.65221], podlazia: 1,
  obrys: [[12.1, 11.6], [6.4, 11.6], [6.4, 13.3], [3.4, 13.3], [3.5, 11.6], [0.1, 11.5], [0.0, 2.1], [12.7, 2.1], [23.3, 2.1], [24.3, 2.1], [24.2, -0.0], [30.8, 0.1], [30.8, 4.2], [24.6, 4.1], [24.6, 7.9], [20.3, 7.9], [20.3, 9.6], [15.9, 9.6], [15.9, 8.0], [12.2, 8.1]],
st: { OM: 0xe0d8c2, SOK: 0x8a4a44, vs: 0.6, RAM: 0x8a3a38, KR: 0x6b5a50, LEM: 0x57342a, DR: 0x8a3a38, KM: 0x9a5444 }, dl: 1.6,
  D: [[0, 24.6, 3.4, 10, 3.9, 'v', { r: 1.8, pe: 0.7, w: 2.9, ow: [1.1, 1.5], dv: 3 }], [24.3, 30.8, 0, 7.9, 3.7, 'p', { w: 2.9, ow: [1.4, 1.3] }]], K: [[0, 24.3, 1.9, 3.5, 3.4, 'k', { l: 0x8a4a40, c: 0x8a867d, pod: 0xb5ae9e, st: 0x8a3a38, zs: 2.4, k: 3.4, h: 0.5 }]], T: [['N', 12, 3.85, 1.9, 3.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
