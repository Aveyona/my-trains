// Bratislava-Lamač: žltá stanica s modrými oblúkovými lemami strechy: poschodová časť a nízka hala s názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lamac = blok({
  nazov: 'Bratislava-Lamač', p: [170502393, 481850556], os: [0.65918, 0.75199], podlazia: 2,
  obrys: [[37.8, 16.0], [31.8, 16.0], [31.8, 17.0], [27.8, 17.0], [27.8, 15.9], [-0.0, 15.9], [0.0, 3.1], [25.0, 3.1], [25.0, 0.0], [37.9, 0.0]],
st: { OM: 0xe9d7a0, SOK: 0x7a6e80, vs: 0.6, RAM: 0xe6e6e0, LEM: 0x2f62a4, DR: 0x2f62a4, KM: 0xd9d0b0 }, dl: 4,
  D: [[0, 25.1, 3.1, 15.9, 7.2, 'p', { n: 2, w: 2.9, ow: [1.7, 1.5], lh: 1, k: [[21, 13]] }], [25, 37.9, 0, 16, 4.2, 'o', { r: 1.1, w: 3.2, n: 1, kr: 0x2f62a4 }]], K: [[14, 25, 0.2, 3.2, 3.6, 'k', { l: 0x2f62a4, c: 0x8a867d, pod: 0xd9d4c6, st: 0x2f62a4, zs: 0.7, k: 4, h: 0.8 }]], T: [['N', 19.5, 4, 0.1, 6], ['N', 31.5, 3.65, 0, 6]],
});
