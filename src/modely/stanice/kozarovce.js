// Kozárovce: starší dom s hnedou strechou a pri ňom nízka stanica s dlhým tmavým prístreškom a bielou nadstavbou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kozarovce = blok({
  nazov: 'Kozárovce', p: [185360218, 483107764], os: [-0.29227, 0.95633], podlazia: 2,
  obrys: [[0.1, 1.7], [0.0, 0.1], [4.1, 0.0], [4.1, 1.9], [9.6, 1.9], [9.6, 2.2], [16.2, 2.3], [16.2, 14.3], [9.6, 14.3], [9.7, 14.6], [0.1, 14.6]],
st: { OM: 0xdcd8cc, SOK: 0x8a7a70, vs: 0.6, RAM: 0x6b3a30, KR: 0x7e4a3e, LEM: 0x4a332a, DR: 0x57302a, KM: 0x9a4a3a }, dl: 2,
  D: [[0, 16.2, 2, 14.4, 4.4, 's', { r: 3.4, w: 3, ow: [1.2, 1.6] }], [-26.2, 0.1, 1.9, 16, 3.8, 'p', { sk: 'N', w: 3, c: 0x7a4a3c, lh: 0.4 }], [-15, -1.5, 3.6, 14, 7, 'p', { n: 2, w: 3, ow: [2, 1.3], bez: 'N', lh: 0.4, lem: 0xd2cec2, k: [[-3, 9]] }]], K: [[-26.4, 0, 0, 2, 3.4, 'k', { l: 0x4a332a, c: 0x6b655c, pod: 0x7a4a3c, st: 0x57302a, zs: 0.5, k: 4.4, h: 0.5 }]], T: [['N', -11, 6.4, 3.55, 4]],
  e: (S, { F }) => { for (let x = -13.4; x < -2; x += 2.9) S.okno('N', 3.6, x, F + 5.5, 1.9, 1, { n: 3 }); },
});
