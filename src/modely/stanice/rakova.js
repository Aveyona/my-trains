// Raková: béžová prízemná stanica s ošúchanou omietkou, hnedočervenou strechou a okrúhlym okienkom v štíte.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rakova = blok({
  nazov: 'Raková', p: [187368923, 494468199], os: [0.99087, -0.13486], podlazia: 1,
  obrys: [[9.7, 11.7], [4.2, 11.7], [4.2, 12.8], [1.5, 12.8], [1.5, 11.9], [0.0, 11.9], [0.0, -0.0], [9.7, -0.0]],
st: { OM: 0xe0cba8, SOK: 0xb09a80, vs: 0.4, RAM: 0x6b3a2c, KR: 0x6f4038, LEM: 0x5a302a, DR: 0x8a7a68, KM: 0x9a5444 }, dl: 4.4,
  D: [[0, 9.7, 0, 11.8, 4.2, 'q', { r: 3.5, pe: 0.9, w: 2.9, k: [[4.85, 6]] }]], T: [['N', 4.85, 4.4, 0, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [11.8, 1]]) S.b.rod([4.85, F + 6, z + s * 0.02], [4.85, F + 6, z + s * 0.1], 0.5, 0xe6d6ba, 16).rod([4.85, F + 6, z + s * 0.1], [4.85, F + 6, z + s * 0.12], 0.3, 0x33302c, 16); },
});
