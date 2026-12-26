// Stanča: malá biela zastávka s plochou strechou a otvorenou čakárňou na hranatých stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const stanca = blok({
  nazov: 'Stanča', p: [216584224, 485656979], os: [-0.81105, 0.58497], podlazia: 1,
  obrys: [[0.1, 6.8], [-0.0, 2.1], [11.6, 2.0], [11.6, 0.0], [15.5, 0.0], [15.5, 6.8]],
st: { OM: 0xe6e4dc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0xc9c4b8, DR: 0x7a3a34, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 11.7, 3.6, 6.8, 3.4, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 2 }], [11.6, 15.5, 0, 6.8, 3.5, 'p', { w: 2.9, ow: [1.4, 1.3] }]], K: [[0, 11.6, 0.3, 3.7, 3.1, 'k', { l: 0xc9c4b8, c: 0x8a867d, pod: 0xb5ae9e, st: 0xe6e4dc, zs: 0.8, k: 2.6, h: 0.35 }]], T: [['N', 13.5, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
