// Banská Štiavnica: okrová hala s vysokými oknami, tehlové krídla a dlhé prestrešenie s červenohnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const stiavnica = blok({
  nazov: 'Banská Štiavnica', p: [189151253, 484443855], os: [0.21212, 0.97724], podlazia: 2,
  obrys: [[67.4, 8.5], [81.1, 8.5], [81.1, 19.2], [58.2, 19.2], [58.2, 19.8], [55.7, 19.8], [55.7, 24.4], [46.2, 24.4], [33.4, 24.4], [33.4, 14.2], [23.1, 14.2], [23.1, 11.2], [17.9, 11.2], [13.2, 11.2], [13.2, 12.1], [-0.0, 12.1], [0.0, 0.0], [18.2, 0.0], [45.8, 0.0], [58.3, 0.0], [58.2, 5.6], [67.4, 5.6]],
st: { OM: 0xd9b777, SOK: 0x7a6a58, RAM: 0x5a4a40, KR: 0x8a4a3a, LEM: 0x6b5244 }, dl: 6.4,
  D: [[33.4, 58.2, 0, 24.4, 10, 'p', { sk: 'NS', w: 3, dolu: [3.6, 0x8a4a3a] }], [0, 33.4, 0, 12, 7, 'p', { c: 0xa8604a, k: [[12, 6]] }], [58.2, 67.4, 0.2, 19.2, 4.4, 'p', { c: 0xa8604a }], [67.4, 81.1, 5.6, 19.2, 4.4, 'p']],
  K: [[-0.5, 67.4, -4.6, 0, 3.6, 'p', { k: 5, st: 0xb9b3a4 }]], T: [['N', 45.8, 9.4, 0, 9], ['S', 45.8, 9.4, 24.4, 9], ['Z', 6, 5.2, 0, 5]],
});
