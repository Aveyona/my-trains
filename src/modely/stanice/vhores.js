// Veľký Horeš: biela stanica s červenou strechou: poschodová časť na kraji a dlhá prízemná hala.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vhores = blok({
  nazov: 'Veľký Horeš', p: [219135186, 483901604], os: [0.98173, 0.19029], podlazia: 2,
  obrys: [[37.9, 13.5], [27.9, 13.6], [27.1, 13.1], [22.4, 13.0], [21.7, 13.7], [14.0, 13.7], [13.2, 13.1], [0.0, 13.1], [0.1, 8.3], [0.1, 1.9], [19.9, 1.9], [20.1, 0.1], [23.2, -0.0], [23.6, 1.5], [28.7, 1.5], [29.0, 2.1], [37.9, 2.1]],
st: { OM: 0xe6e5df, SOK: 0x9a968c, vs: 0.6, RAM: 0x57443a, KR: 0x9a4434, LEM: 0x57302a, DR: 0x57342a, KM: 0xc9c0b0 }, dl: 5,
  D: [[0, 13.2, 1.9, 13.1, 6.9, 'v', { r: 2.6, pe: 0.7, n: 2, w: 3, ow: [1.4, 1.5] }], [13.1, 37.9, 1.9, 13.2, 4, 's', { r: 2.9, w: 3.2, ow: [1.4, 1.4], dv: 3 }]], K: [[18, 30, 0, 2, 3.2, 'p', { c: 0x9a4434, st: 0xd9d6cc, k: 3, dy: 0.6 }]], T: [['N', 8, 4.05, 1.9, 3.2], ['Z', 7.5, 4.05, 0, 3.2], ['S', 28, 3.4, 13.2, 3]],
});
