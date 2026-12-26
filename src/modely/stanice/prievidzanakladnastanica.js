// Prievidza nákladná stanica: nízka béžová prevádzková budova s plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const prievidzanakladnastanica = blok({
  nazov: 'Prievidza nákladná stanica', p: [186086829, 487670598], os: [0.78472, -0.61986], podlazia: 1,
  obrys: [[-0.0, 0.0], [8.4, 0.0], [8.5, 9.6], [0.0, 9.6]],
st: { OM: 0xcbc3b0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 1.2,
  D: [[0, 8.5, 0, 9.6, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5], dv: 3 }]],  T: [['N', 5.4, 3.4, 0, 5.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
