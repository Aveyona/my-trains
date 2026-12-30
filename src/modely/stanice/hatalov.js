// Hatalov: žltá prízemná stanica s hnedočervenými okenicami, valbovou strechou a krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hatalov = blok({
  nazov: 'Hatalov', p: [218697645, 486518984], os: [0.24972, 0.96832], podlazia: 1,
  obrys: [[25.4, 0.0], [25.4, 11.0], [-0.0, 11.0], [0.0, 0.0]],
st: { OM: 0xe6cd86, SOK: 0x8a7a68, vs: 0.6, RAM: 0x7a3a34, KR: 0xa04a3a, LEM: 0x57302a, DR: 0x7a3030, KM: 0xb5a898 }, dl: 5,
  D: [[0, 25.4, 0, 11, 4.9, 'v', { r: 3.6, pe: 0.8, w: 3.1, ow: [1.6, 1.5], on: { sam: 0x8a3a34 }, k: [[10, 5], [17, 5]] }]], K: [[9, 14.5, -1.5, 0.1, 3.2, 'p', { c: 0xa04a3a, st: 0x7a4438, k: 2.7, dy: 0.5 }]], T: [['N', 20, 3.5, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
