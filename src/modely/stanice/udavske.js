// Udavské: biela prízemná stanica so sivomodrou plechovou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const udavske = blok({
  nazov: 'Udavské', p: [219469818, 489657410], os: [-0.03923, 0.99923], podlazia: 1,
  obrys: [[-0.0, -0.0], [16.0, 0.1], [16.1, 7.2], [0.1, 7.2]],
st: { OM: 0xe6e3da, SOK: 0x8f8a80, vs: 0.6, RAM: 0x57443a, KR: 0x8f9ca4, LEM: 0x57382c, DR: 0x57342a, KM: 0xb5a898 }, dl: 4.8,
  D: [[0, 16, 0, 7.2, 3.8, 's', { r: 2.3, pr: 0.6, w: 3.1, ow: [1.1, 1.5], k: [[6, 3.6]] }]], T: [['N', 5.5, 3.2, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
