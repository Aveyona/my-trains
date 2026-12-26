// Rajec: biela konečná stanica: poschodové krídlo so štítom a tmavočervenou strechou, nízka čakáreň a krytý perón.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rajec = blok({
  nazov: 'Rajec', p: [186438368, 490903638], os: [-0.23294, 0.97249], podlazia: 2,
  obrys: [[-0.0, 0.0], [27.8, 0.0], [27.9, 15.8], [19.4, 15.9], [19.4, 13.0], [0.3, 13.1], [0.3, 8.6]],
st: { OM: 0xe9e7e2, SOK: 0x57403c, vs: 0.6, RAM: 0xe6e3da, KR: 0x7a3a36, LEM: 0x4a302c, DR: 0x57443a, KM: 0xa85a3c }, dl: -0.7, dlx: [0, 29.8], lampy: 0,
  D: [[19.4, 27.8, 2.6, 15.8, 6.9, 'q', { r: 3.9, pe: 0.9, w: 2.8, n: 2, ow: [1, 1.7] }], [14, 19.5, 2.6, 13, 6.5, 's', { r: 2.6, n: 2, w: 2.7, ow: [0.9, 1.6], k: [[17, 9.5], [18.4, 9.5]] }], [0.2, 14, 2.6, 13, 3.7, 'p', { w: 3.2, ow: [1.8, 1.7], dv: 3 }]], K: [[0.2, 27.8, 0.9, 2.7, 3.2, 'p', { c: 0x57504a, st: 0x4a302a, k: 4.5, dy: 0.6 }]], T: [['N', 9.5, 2.7, 0.85, 2.4]],
});
