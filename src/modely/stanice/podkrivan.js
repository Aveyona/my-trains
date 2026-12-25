// Podkriváň: malá béžová zastávka s hnedou sedlovou strechou a podstienkom na tehlových stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const podkrivan = blok({
  nazov: 'Podkriváň', p: [194670864, 485164502], os: [-0.24747, -0.96890], podlazia: 1,
  obrys: [[14.9, 0.0], [14.9, 8.4], [0.0, 8.4], [0.0, -0.0]],
st: { OM: 0xd3c4a4, SOK: 0x8a7a64, RAM: 0x57443a, KR: 0x8a5442, LEM: 0x4a3228, DR: 0x57392c }, dl: 7.4,
  D: [[0, 14.9, 2.6, 8.4, 3.9, 's', { r: 2.4, w: 2.8 }]], K: [[0, 14.9, 0.1, 2.7, 3.1, 'p', { c: 0x8a5442, st: 0x9a5040, k: 3.5, dy: 0.7 }]], T: [['Z', 5.5, 4.5, 0, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['V', 5.5, 4.5, 14.9, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
