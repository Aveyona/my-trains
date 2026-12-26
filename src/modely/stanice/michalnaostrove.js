// Michal na Ostrove: biela stanica so štítom ku koľaji a hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const michalnaostrove = blok({
  nazov: 'Michal na Ostrove', p: [175053389, 480182102], os: [-0.97748, -0.21102], podlazia: 1,
  obrys: [[6.6, -0.0], [6.6, 11.8], [0.0, 11.8], [0.0, -0.0]],
st: { OM: 0xe6e2d8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b4e42, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 6.6, 0, 11.8, 3.8, 'q', { r: 1.9, w: 2.9, ow: [1.1, 1.5], k: [[3.7, 6.5]], dv: 3 }]],  T: [['N', 3.3, 3.65, 0, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
