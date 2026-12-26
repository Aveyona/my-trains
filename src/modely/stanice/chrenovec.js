// Chrenovec: sivobéžová stanica s plochou strechou: poschodová kancelária a prízemný otvorený prístrešok.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const chrenovec = blok({
  nazov: 'Chrenovec', p: [187120382, 487781224], os: [0.97958, 0.20107], podlazia: 2,
  obrys: [[16.2, 12.5], [10.5, 12.5], [0.0, 12.5], [0.0, 0.0], [10.4, -0.0], [16.3, 0.0]],
st: { OM: 0xcfc6b2, SOK: 0x8f8876, vs: 0.5, RAM: 0x6b5a4c, LEM: 0x9a9282, DR: 0x9a5a34, KM: 0xc9c4b8 }, dl: 4,
  D: [[0, 10.4, 0, 12.5, 6.8, 'p', { n: 2, w: 3.2, ow: [1.8, 1.4], lh: 0.35, k: [[3, 9]] }], [10.4, 16.3, 5.5, 12.5, 3.7, 'p', { w: 3, dv: 0 }]], K: [[10.4, 16.3, 0, 5.6, 3.4, 'k', { l: 0x9a9282, c: 0x8a867d, pod: 0xb5ae9e, st: 0xbfb6a2, zs: 0.4, k: 2.6, h: 0.4, rs: 0.2 }]], T: [['N', 5.2, 4.05, 0, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 7, 5.6, 0, 2.6]],
});
