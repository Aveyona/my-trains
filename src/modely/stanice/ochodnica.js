// Ochodnica: béžová prízemná budova s vyšším čelom pri priecestí, veľkými oknami a krytým podstienkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ochodnica = blok({
  nazov: 'Ochodnica', p: [188069124, 493473439], os: [0.00286, -1.00000], podlazia: 1,
  obrys: [[25.4, 0.0], [25.4, 3.0], [35.7, 3.0], [35.7, 10.9], [34.0, 10.9], [34.0, 12.4], [29.3, 12.4], [29.3, 10.9], [25.5, 10.9], [25.5, 12.7], [3.8, 12.7], [3.8, 9.4], [0.0, 9.4], [0.0, -0.0]],
st: { OM: 0xe6d8b0, SOK: 0xa89a7c, vs: 0.4, RAM: 0xeeece4, LEM: 0x9aa0a0, DR: 0x6b4a34 }, dl: 5,
  D: [[0, 9.4, 0, 9.4, 4.4, 'p', { w: 3.1, ow: [2.4, 1.9], dv: 0 }], [9.4, 25.4, 3, 12.7, 3.7, 'p', { w: 2.7, dv: 3 }], [25.4, 35.7, 3, 12.4, 3.9, 'p', { w: 2.7, c: 0xd6cdb4 }]], K: [[9.4, 25.4, 0.1, 3.1, 3.5, 'k', { l: 0x8f8a7c, c: 0x8a867d, pod: 0xd9cfae, st: 0x8a4a3a, zs: 0.4, k: 4 }]], T: [['N', 4.7, 3.9, 0, 4]],
});
