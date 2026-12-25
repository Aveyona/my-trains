// Partizánske: dlhá poschodová budova s presklenými stenami medzi bielymi stĺpmi a vyššou strednou halou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const partizanske = blok({
  nazov: 'Partizánske', p: [183703107, 486269827], os: [0.97815, -0.20791], podlazia: 2,
  obrys: [[99.4, 11.1], [114.0, 10.9], [114.0, 17.8], [113.5, 17.9], [113.1, 17.9], [111.9, 17.9], [111.8, 15.9], [99.5, 15.9], [99.5, 31.6], [91.5, 31.6], [91.4, 25.8], [67.2, 25.7], [67.2, 27.5], [47.3, 27.7], [34.6, 27.7], [34.6, 25.7], [10.4, 25.7], [10.4, 26.1], [0.0, 26.0], [0.2, 8.9], [0.3, 5.2], [0.3, 0.0], [45.8, -0.0], [99.6, 0.0], [99.5, 5.6], [99.5, 9.1]],
st: { OM: 0xe9e8e2, SOK: 0x8f897d, RAM: 0xd9dcda, LEM: 0xe3e1da, DR: 0x4a5a64 }, dl: 3, dosah: 90,
  D: [[0.3, 99.5, 0, 25.8, 8, 'p', { sk: 'NS', w: 4.4, ow: [1.8, 1.7] }], [34.6, 67.2, 1, 27.6, 10.6, 'p', { sk: 'S', w: 3.6 }], [99.5, 114, 11, 17.8, 4, 'p']],
  T: [['N', 50, 7.6, 0, 9], ['S', 50.9, 10, 27.6, 9]],
});
