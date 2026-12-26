// Rimavské Janovce: krémovožltá prízemná stanica s hnedou strechou, polvalbovým štítom a krídlom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rjanovce = blok({
  nazov: 'Rimavské Janovce', p: [200561269, 483524853], os: [-0.36630, -0.93050], podlazia: 1,
  obrys: [[-0.0, 8.8], [0.0, 0.0], [6.1, 0.0], [6.1, 0.8], [16.1, 0.8], [16.1, 8.8]],
st: { OM: 0xe6cf96, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x5f4a42, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 6.1, 0, 8.8, 4.1, 'q', { r: 2.4, w: 2.8, ow: [1, 1.6] }], [6, 16.1, 0.8, 8.8, 3.9, 's', { r: 2.5, w: 2.9, ow: [1.1, 1.5], k: [[9, 5]] }]], T: [['N', 3.05, 3.85, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
