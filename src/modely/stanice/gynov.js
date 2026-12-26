// Gyňov: krémová prízemná stanica s hnedou strechou a dvoma krídlami do pravého uhla.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const gynov = blok({
  nazov: 'Gyňov', p: [213076060, 485885458], os: [0.51356, -0.85805], podlazia: 1,
  obrys: [[14.1, 2.0], [14.1, 6.7], [7.7, 6.8], [7.9, 16.0], [2.2, 16.1], [2.2, 11.3], [0.0, 11.4], [0.0, 8.2], [2.2, 8.1], [2.1, 0.0], [9.6, 0.0], [9.6, 2.0]],
st: { OM: 0xe9dfbc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b5c54, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[2.2, 9.6, 0, 16, 4, 'q', { r: 2.4, w: 2.8, ow: [1, 1.6], k: [[6, 7], [6, 10]] }], [9.5, 14.1, 2, 6.7, 3.8, 's', { r: 1.7, w: 2.9, ow: [1.1, 1.5] }]], T: [['N', 5.9, 3.8, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
