// Ďurková: sivá prízemná zastávka s hnedosivou stanovou strechou a tehlovými stĺpikmi pri vchode.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const durkova = blok({
  nazov: 'Ďurková', p: [208762471, 492450824], os: [-0.13299, -0.99112], podlazia: 1,
  obrys: [[13.1, 0.0], [13.1, 8.3], [0.0, 8.3], [0.0, 0.0]],
st: { OM: 0xcac8c0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x7a3430, KR: 0x6b5c54, LEM: 0x57342a, DR: 0x8a2e2a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 13.1, 0, 8.3, 3.9, 'v', { r: 2.7, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[8, 5]] }]], T: [['N', 6.5, 3.3, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
