// Varín: biela stanica s poschodím, plochou strechou a tehlovým krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const varin = blok({
  nazov: 'Varín', p: [188485134, 492015832], os: [-0.93352, -0.35853], podlazia: 2,
  obrys: [[5.4, 0.0], [0.0, -0.0], [0.0, 11.6], [5.1, 11.6], [5.1, 17.4], [10.6, 17.4], [10.6, 2.9], [5.4, 2.9]],
st: { OM: 0xe6e4de, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[4.2, 10.6, 0, 17.4, 6.6, 'p', { w: 2.9, ow: [1.1, 1.6], n: 2 }], [0, 4.3, 2.1, 17.4, 3.8, 'p', { w: 2.9, ow: [1.2, 1.3], dv: 3 }]],  T: [['N', 7.4, 3.7, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
