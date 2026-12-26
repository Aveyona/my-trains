// Ráztočno: krémová stanica s poschodovou nadstavbou a modrým lemom prístrešku pozdĺž celej budovy.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const raztocno = blok({
  nazov: 'Ráztočno', p: [187622369, 487680500], os: [0.64878, 0.76097], podlazia: 2,
  obrys: [[-0.0, 13.0], [0.0, 0.0], [23.5, -0.0], [23.5, 6.6], [5.8, 6.6], [5.8, 13.0]],
st: { OM: 0xe2d8b8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x9a9478, DR: 0x57342a, KM: 0x9a5444 }, dl: 5,
  D: [[0, 23.5, 1.6, 6.6, 3.8, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 4 }], [0, 5.8, 6.5, 13, 3.8, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 0 }], [3.5, 13.5, 2.8, 6.55, 6.9, 'p', { w: 2.9, ow: [1.4, 1.3], n: 2, lh: 0.35 }]], K: [[0, 23.5, 0.2, 1.7, 3.5, 'k', { l: 0x3f4a6a, c: 0x8a867d, pod: 0xb5ae9e, st: 0x57504a, zs: 0.7, k: 3.8, h: 0.5 }]], T: [['N', 16, 4.05, 0.4, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
