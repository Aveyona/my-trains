// Utekáč: dlhá biela poschodová stanica so svetlou valbovou plechovou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const utekac = blok({
  nazov: 'Utekáč', p: [198053217, 486033737], os: [-0.21879, -0.97577], podlazia: 2,
  obrys: [[30.5, 7.8], [0.0, 7.8], [0.3, 0.0], [30.6, 0.1]],
st: { OM: 0xe6e5df, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x9aa0a2, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4,
  D: [[0, 30.5, 0, 7.8, 6.4, 'v', { r: 2, pe: 0.7, w: 2.9, ow: [1.1, 1.5], n: 2, dv: 4 }]], T: [['N', 24, 3.65, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['V', 4, 3.8, 30.5, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
