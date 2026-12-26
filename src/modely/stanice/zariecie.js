// Žilina-Záriečie: prízemná stanica s vysokou tmavou valbovou strechou a svetlými stenami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zariecie = blok({
  nazov: 'Žilina-Záriečie', p: [187309773, 492184955], os: [0.02996, 0.99955], podlazia: 1,
  skryte: [[47.4, 219.2], [107.0, 171.2]],
  obrys: [[18.2, 3.8], [28.3, 3.8], [28.3, 13.9], [16.3, 13.9], [0.0, 13.9], [0.0, 1.6], [14.2, 1.7], [14.2, 0.8], [14.2, 0.0], [18.2, 0.0], [18.2, 0.7]],
st: { OM: 0xcfcac0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x4a4a50, LEM: 0x4a4a50, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 28.3, 1.6, 13.9, 4, 'v', { r: 5, pe: 0.7, w: 2.9, ow: [1.1, 1.5], dv: 4 }], [14.2, 18.2, 0, 1.7, 3.3, 'p', { w: 2.9, ow: [1.4, 1.3] }]], T: [['N', 8, 3.4, 1.6, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
