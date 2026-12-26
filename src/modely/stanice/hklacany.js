// Hronské Kľačany: žltá nízka zastávka s plochou strechou, tehlovým soklom a krytým nástupišťom s modrou tabuľou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hklacany = blok({
  nazov: 'Hronské Kľačany', p: [185820908, 482470296], os: [0.17774, 0.98408], podlazia: 1,
  obrys: [[-0.0, 7.4], [0.0, -0.0], [20.9, 0.0], [20.9, 4.5], [25.0, 4.5], [25.0, 12.2], [14.0, 12.2], [14.0, 5.0], [5.7, 5.0], [5.7, 7.4]],
st: { OM: 0xe6cc84, SOK: 0x9a6a54, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x8a6a50, DR: 0x8a302c, KM: 0x9a5444 }, dl: 2, lampy: 0,
  D: [[0, 20.9, 1.7, 6, 3.7, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 2 }], [14, 25, 4.5, 12.2, 4.2, 'p', { w: 2.9, ow: [1.4, 1.3] }]], K: [[0, 20.9, 0, 1.8, 3.4, 'k', { l: 0x8a6a50, c: 0x8a867d, pod: 0xb5ae9e, st: 0x8a4438, zs: 0.5, k: 4.2, h: 0.45 }]], T: [['N', 11, 3.7, -0.05, 3.4]],
});
