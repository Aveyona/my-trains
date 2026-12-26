// Rohožník: dlhá krémová prízemná stanica s plochou strechou, hnedým lemom a zapusteným vchodom s názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rohoznik = blok({
  nazov: 'Rohožník', p: [171712786, 484526978], os: [-0.91421, 0.40525], podlazia: 1,
  obrys: [[0.0, -0.0], [40.7, -0.0], [40.7, 9.9], [21.7, 9.9], [21.7, 13.8], [0.0, 13.8]],
st: { OM: 0xdcd6c2, SOK: 0x8a8474, vs: 0.5, RAM: 0xeeeee8, LEM: 0x57483c, DR: 0x57443a, KM: 0xa86a54 }, dl: 4.4,
  D: [[0, 40.7, 1.4, 11.6, 4.1, 'p', { w: 3, ow: [1.9, 1.5], dv: 6, pe: 1.3, lh: 0.5, k: [[36, 9]] }], [40.6, 50.7, 0.4, 13.1, 3.8, 'p', { w: 3, ow: [1.5, 1.2], lh: 0.3 }]], K: [[20, 28, -0.6, 1.5, 3, 'k', { l: 0x57483c, c: 0x8a867d, pod: 0xb5b0a4, st: 0x57504a, zs: -0.2, k: 3.6, h: 0.3 }]], T: [['N', 24, 4.05, -0.1, 4.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 6, 3.45, 0, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
