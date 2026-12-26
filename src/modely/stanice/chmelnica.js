// Chmeľnica: okrová nízka zastávka s plochou strechou a stĺpovým podlubím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const chmelnica = blok({
  nazov: 'Chmeľnica', p: [207309145, 492920081], os: [-0.77229, -0.63527], podlazia: 1,
  obrys: [[20.0, 0.0], [0.0, -0.0], [-0.0, 10.2], [19.9, 10.2]],
st: { OM: 0xd9bc84, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x7a3a30, KR: 0x57443a, LEM: 0x8a6a4c, DR: 0x7a3a30, KM: 0x9a5444 }, dl: 3.4, lampy: 0,
  D: [[0, 20, 2.6, 10.2, 3.8, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 2 }]], K: [[0, 20, 0, 2.7, 3.4, 'k', { l: 0x8a6a4c, c: 0x8a867d, pod: 0xb5ae9e, st: 0xd9bc84, zs: 0.5, k: 4, h: 0.45 }]], T: [['N', 12, 3.5, -0.05, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
