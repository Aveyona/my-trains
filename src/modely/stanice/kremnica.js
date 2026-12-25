// Kremnica: okrová budova: poschodová časť so sedlovou strechou a menami na štíte, nižšie krídlo a veranda.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kremnica = blok({
  nazov: 'Kremnica', p: [189239547, 486975429], os: [0.03735, 0.99930], podlazia: 2,
  obrys: [[0.0, 0.0], [46.1, 0.0], [46.1, 9.9], [26.0, 9.9], [26.0, 11.8], [0.0, 11.8]],
st: { OM: 0xe3c98a, SOK: 0x9a8a70, RAM: 0x6b4a38, KR: 0x6a4a3c }, dl: 3.4,
  D: [[0, 26, 0, 11.6, 7, 's', { r: 3, k: [[7, 5], [18, 7]] }], [26, 46.1, 0, 9.9, 4, 's', { r: 2.7 }]],
  K: [[0.4, 47, -3, 0, 3.2, 'p', { k: 3.8 }]], T: [['Z', 5.8, 7.3, 0, 4.6, undefined, { bg: '#e3c98a', fg: '#4a3a2c' }], ['N', 13, 4.5, 0, 3.6]],
});
