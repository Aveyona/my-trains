// Hronovce: žltohnedá prízemná stanica s hnedou strechou a troma komínmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hronovce = blok({
  nazov: 'Hronovce', p: [186501917, 480061246], os: [-0.06578, -0.99783], podlazia: 1,
  obrys: [[0.0, -0.0], [11.4, -0.0], [11.4, 6.0], [0.0, 6.0]],
st: { OM: 0xdcc08c, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x7a5a48, KR: 0x745a4e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 11.4, 0, 6, 4, 's', { r: 2.2, w: 2.9, ow: [1.1, 1.5], k: [[3, 3], [6, 3], [8.5, 3]] }]], T: [['N', 5.7, 3.4, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
