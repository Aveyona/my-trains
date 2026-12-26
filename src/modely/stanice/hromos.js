// Hromoš: sivobéžová nízka zastávka s plochou strechou a otvorenou stĺpovou čakárňou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hromos = blok({
  nazov: 'Hromoš', p: [208049594, 492655363], os: [0.66399, 0.74774], podlazia: 1,
  obrys: [[0.0, 11.0], [0.0, 0.0], [19.2, -0.0], [19.1, 11.0]],
st: { OM: 0xd2cbb8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x8a8474, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 19.2, 2.8, 11, 3.7, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 2 }]], K: [[0, 14, 0, 2.9, 3.4, 'k', { l: 0x8a8474, c: 0x8a867d, pod: 0xb5ae9e, st: 0xc9c2ae, zs: 0.5, k: 3.4, h: 0.45 }]], T: [['N', 13, 3.4, -0.05, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
