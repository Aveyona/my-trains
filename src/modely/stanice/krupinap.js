// Krupina predmestie: sivobiela prízemná zastávka s tmavou strechou a dlhým stĺpovým podlubím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const krupinap = blok({
  nazov: 'Krupina predmestie', p: [190671983, 483604536], os: [-0.35098, -0.93638], podlazia: 1,
  obrys: [[-0.0, 2.8], [3.8, 2.7], [3.8, 0.0], [8.9, 0.0], [8.8, 1.1], [14.7, 1.1], [14.7, 11.4], [9.6, 11.5], [9.6, 9.7], [0.1, 9.7]],
st: { OM: 0xd9d6cc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b5a50, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 14.7, 2.8, 9.7, 3.9, 's', { r: 2.4, w: 2.9, ow: [1.1, 1.5], dv: 2 }], [9.6, 14.7, 9.6, 11.4, 3, 'p', { w: 2.9, ow: [1.4, 1.3] }]], K: [[0, 14.7, 1, 2.9, 3.1, 'p', { c: 0x6b5a50, st: 0xd9d6cc, k: 2.9, dy: 0.6 }]], T: [['N', 5, 3, 0.95, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
