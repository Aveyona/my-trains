// Rudno nad Hronom: béžová stanica: poschodová kocka a nízka časť s dlhým krytým podlubím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rudno = blok({
  nazov: 'Rudno nad Hronom', p: [186816561, 484349179], os: [0.86679, -0.49868], podlazia: 2,
  obrys: [[21.1, 10.8], [0.0, 10.8], [0.0, 3.8], [15.0, 3.7], [15.0, 0.1], [22.7, 0.0], [22.7, 5.5], [25.5, 5.5], [25.6, 12.0], [21.1, 12.0]],
st: { OM: 0xd6c6ae, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x9a8a74, DR: 0x57342a, KM: 0x9a5444 }, dl: 5,
  D: [[15, 22.7, 0, 10.8, 6.8, 'p', { w: 2.9, ow: [1.4, 1.3], n: 2, lh: 0.35, k: [[17, 9]] }], [0, 15.1, 3.7, 10.8, 3.7, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 3 }], [22.6, 25.5, 5.5, 12, 3.2, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 0 }]], K: [[0, 15, 1.2, 3.8, 3.5, 'k', { l: 0x7a5040, c: 0x8a867d, pod: 0xb5ae9e, st: 0x6b4a3c, zs: 1.7, k: 3.6, h: 0.45 }]], T: [['N', 8, 3.95, 1, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
