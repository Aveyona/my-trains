// Podolínec: krémová prízemná stanica s hnedou valbovou strechou a krytým vchodom so stĺpmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const podolinec = blok({
  nazov: 'Podolínec', p: [205269549, 492552275], os: [-0.49231, 0.87042], podlazia: 1,
  obrys: [[0.2, 2.9], [16.8, 2.7], [16.9, 0.1], [20.0, 0.0], [20.2, 2.8], [25.5, 2.6], [25.7, 5.1], [24.1, 5.3], [24.2, 14.4], [0.0, 14.4]],
st: { OM: 0xe2cb9c, SOK: 0x8a7258, vs: 0.6, RAM: 0x57443a, KR: 0x6b4c40, LEM: 0x57342a, DR: 0x9a3a32, KM: 0x9a5444 }, dl: 5,
  D: [[0, 24.2, 2.8, 14.4, 4.3, 'v', { r: 2.9, pe: 0.9, w: 3, ow: [1.4, 1.7], k: [[12, 8]] }]], K: [[6, 18, 0, 2.9, 3.4, 'p', { c: 0x6b4c40, st: 0x8a3a32, k: 4, dy: 0.5 }]], T: [['N', 12, 3.3, -0.1, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
