// Makov: sivá poschodová konečná stanica s hnedočervenou sedlovou strechou a okrúhlym okienkom v štíte.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const makov = blok({
  nazov: 'Makov', p: [184844857, 493722487], os: [-0.90024, 0.43540], podlazia: 2,
  obrys: [[0.0, 0.0], [9.7, 0.0], [9.7, 11.9], [0.0, 11.9]],
st: { OM: 0xb9b0a0, SOK: 0x8f887c, vs: 0.4, RAM: 0xe0dccf, KR: 0x7e3f38, LEM: 0x6b2c28, DR: 0x4a302a, KM: 0x8a4a3e }, dl: 3.8,
  D: [[0, 9.7, 0, 11.9, 7.2, 'q', { r: 4.1, pe: 1, w: 3, n: 2, ow: [1, 1.6], k: [[4.85, 6]] }]], T: [['N', 4.85, 4.2, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [11.9, 1]]) S.b.rod([4.85, F + 8.9, z + s * 0.02], [4.85, F + 8.9, z + s * 0.09], 0.42, 0x8a4038, 16).rod([4.85, F + 8.9, z + s * 0.09], [4.85, F + 8.9, z + s * 0.11], 0.3, 0x2c2a28, 16); },
});
