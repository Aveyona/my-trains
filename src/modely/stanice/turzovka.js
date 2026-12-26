// Turzovka: béžová budova zo 70. rokov: poschodový blok, nízka presklená hala s výrazným pásom strechy a prístrešok s veľkým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const turzovka = blok({
  nazov: 'Turzovka', p: [186285942, 494037196], os: [-1.00000, -0.00193], podlazia: 2,
  obrys: [[49.3, 11.5], [49.3, 2.2], [42.5, 2.2], [42.5, 0.0], [23.0, 0.0], [-0.0, 0.0], [0.0, 12.7], [23.0, 12.7], [42.5, 12.7], [42.5, 11.5]],
st: { OM: 0xd3c6ae, SOK: 0x6b3f34, vs: 0.6, RAM: 0xe0ded6, LEM: 0xc9c4b6, DR: 0x57392e }, dl: 3.8,
  D: [[23, 42.5, 0, 12.7, 7.5, 'p', { n: 2, w: 2.9, ow: [1.6, 1.7], lh: 0.4 }], [0, 23, 0, 12.7, 4.3, 'p', { sk: 'NS', w: 2.9, lh: 1 }], [5, 19, 3, 11, 5.8, 'p', { bez: 'NSZV', dv: 0, lh: 0.4 }], [42.5, 49.3, 2.2, 11.5, 3.6, 'p', { w: 2.8 }], [40.6, 42.3, 8.5, 10.4, 10, 'p', { bez: 'NSZV', dv: 0 }]], K: [[0, 23, -2.6, 0.1, 3.7, 'k', { l: 0xc9c4b6, c: 0x8a867d, pod: 0xd9d4c6, st: 0x7a7468, zs: -2.2, k: 3.8, h: 0.6 }]], T: [['N', 11.5, 5, -2.3, 7, undefined, { bg: '#d9d4c6', fg: '#3b6a94', h: 1 }]],
});
