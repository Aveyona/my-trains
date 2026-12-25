// Čierna nad Tisou: béžová budova s vysokou zasklenou halou k mestu, poschodovými krídlami a hnedou sedlovou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cierna = blok({
  nazov: 'Čierna nad Tisou', p: [220876688, 484195704], os: [0.95545, -0.29516], podlazia: 2,
  obrys: [[0.3, 0.0], [39.1, -0.0], [38.6, 2.8], [39.0, 12.3], [58.9, 12.3], [58.8, 10.9], [63.9, 10.8], [63.7, 21.2], [14.0, 21.2], [0.2, 21.2], [-0.0, 14.8]],
st: { OM: 0xd9d0b4, SOK: 0x8f8776, RAM: 0xc9c4b4, KR: 0x8f4e3c, LEM: 0x5f3a2e }, dl: 6,
  D: [[0, 39, 0, 21, 8.6, 's', { r: 3.8, sk: 'S', w: 3 }], [39, 58.8, 2.8, 12.3, 4.4, 'p'], [39, 63.8, 12.3, 21.2, 4.4, 'p'], [-25, 0, 0, 14.7, 7.2, 's', { r: 2.8 }]],
  K: [[-24, 58, -4, 0, 3.6, 'k', { l: 0xb9b09a, st: 0x8f8a7a, zs: -3.2, k: 5.4, h: 0.45 }]], T: [['N', 19.5, 7.9, 0, 7], ['S', 19.5, 8, 21, 7]],
});
