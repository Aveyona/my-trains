// Dolný Hričov: biely poschodový domček s červenohnedou strechou a štítom ku koľajam.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hricov = blok({
  nazov: 'Dolný Hričov', p: [186432811, 492410303], os: [-0.44274, 0.89665], podlazia: 2,
  skryte: [[24.4, -253.4]],
  obrys: [[0.0, 0.0], [1.9, 0.0], [12.1, 0.0], [12.1, 11.4], [8.2, 11.4], [0.0, 11.4]],
st: { OM: 0xe9e6db, SOK: 0x8a8a84, vs: 1.1, RAM: 0x5a463c, KR: 0x8a4034, LEM: 0x57302a, KM: 0xa8584a }, dl: 5,
  D: [[0, 12.1, 0.6, 11.4, 9.7, 's', { r: 2.1, w: 2.5, k: [[4, 6]] }]], Q: [[6, 11.8, 'N', 9.7, 2.8, 6, { m: 2 }]], T: [['N', 8.9, 9.8, -0.15, 3.8], ['Z', 6, 9.9, 0, 4]],
  e: (S, { F }) => { S.b.box(6.05, F + 4.1, 0.55, 12.2, 0.2, 0.14, 0x9a968a); },
});
