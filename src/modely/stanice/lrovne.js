// Lednické Rovne: sivobiely poschodový domček so štítom ku koľajam a sivou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lrovne = blok({
  nazov: 'Lednické Rovne', p: [182841327, 490703308], os: [0.79917, -0.60111], podlazia: 2,
  obrys: [[9.6, -0.0], [9.6, 11.8], [0.0, 12.0], [0.1, -0.0]],
st: { OM: 0xdcd8cc, SOK: 0x8a867c, vs: 0.9, RAM: 0x4a5a70, KR: 0x7d7f80, LEM: 0x4f4038 }, dl: 4.6,
  D: [[0, 9.6, 0, 12, 6.8, 'q', { r: 3.4, w: 2.9, k: [[7, 8]] }]], T: [['N', 4.8, 4.3, 0, 5, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]], e: (S, { F }) => { S.okno('N', 0, 4.8, F + 8.3, 0.8, 1, { n: 1, p: 0 }); },
});
