// Švošov: zastávka s béžovým prízemím a šikmým červeným plechovým poschodím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const svosov = blok({
  nazov: 'Švošov', p: [191948777, 491226847], os: [-0.99974, -0.02263], podlazia: 2,
  obrys: [[0.0, 2.2], [5.3, 2.1], [5.3, 0.7], [8.0, 0.7], [8.8, -0.0], [10.7, 0.1], [11.3, 0.8], [22.4, 0.7], [22.3, 7.7], [0.1, 7.7]],
st: { OM: 0xcfc8b6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x8a4a48, LEM: 0x9a4a48, DR: 0x57342a, KM: 0x9a5444 }, dl: 2,
  D: [[-0.1, 22.4, 0.5, 7.8, 3.3, 'p', { w: 3.2, ow: [1.8, 1.5], dv: 3, lh: 0.35, lem: 0x9a4a48 }], [0.3, 22, 1.1, 7.6, 6, 'p', { n: 2, w: 3.2, ow: [1.8, 1.2], dv: 0, c: 0xa04e4c, cs: 0xa04e4c, lem: 0x8a4240 }]], T: [['N', 12, 2.85, 0.5, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
