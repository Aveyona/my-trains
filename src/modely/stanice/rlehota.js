// Revúcka Lehota: biela stanica: poschodová kocka a nízka časť s krytým stĺpovým podlubím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rlehota = blok({
  nazov: 'Revúcka Lehota', p: [201728486, 486656533], os: [-0.88199, -0.47126], podlazia: 2,
  obrys: [[22.9, 3.1], [22.9, 9.4], [14.5, 9.4], [14.4, 8.2], [0.0, 8.2], [0.0, 0.0], [24.3, 0.0], [24.4, 3.0]],
st: { OM: 0xdedcd6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0xa8a59c, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[14.4, 22.9, 0, 9.4, 6.8, 'p', { w: 2.9, ow: [1.4, 1.3], n: 2, lh: 0.35 }], [0, 14.5, 2.4, 8.2, 3.7, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 3 }]], K: [[0, 14.4, 0, 2.5, 3.4, 'k', { l: 0x9a9a94, c: 0x8a867d, pod: 0xb5ae9e, st: 0x57504a, zs: 0.5, k: 3.6, h: 0.45 }]], T: [['N', 18.6, 4.05, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
