// Nálepkovo-Peklisko: žltá prízemná zastávka s hnedou valbovou strechou a plechovou strieškou nad vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const peklisko = blok({
  nazov: 'Nálepkovo-Peklisko', p: [205480896, 488166134], os: [-0.99664, -0.08194], podlazia: 1,
  obrys: [[13.7, 10.7], [5.4, 10.7], [5.4, 8.4], [-0.0, 8.4], [0.0, 0.0], [13.7, 0.0]],
st: { OM: 0xe6c070, SOK: 0xd0ae78, vs: 0.6, RAM: 0x7a3f34, KR: 0x6f5444, LEM: 0x4a342a, DR: 0x57342a, KM: 0xb06a4c }, dl: 4.4,
  D: [[0, 13.7, 0, 8.4, 3.8, 'v', { r: 2.7, w: 2.7, k: [[6, 4], [8.5, 5]] }], [5.4, 13.7, 8.4, 10.7, 3.2, 'p']], K: [[0.4, 6.8, -2.2, 0.1, 3, 'p', { c: 0x8a9490, st: 0x57392c, k: 3, dy: 0.5 }]], T: [['N', 10.6, 3.35, -0.62, 4.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
