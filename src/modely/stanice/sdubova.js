// Sedliacka Dubová: biela dlhá prízemná stanica s hnedočervenou strechou a tmavým soklom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sdubova = blok({
  nazov: 'Sedliacka Dubová', p: [194319727, 492584787], os: [-0.99584, -0.09112], podlazia: 1,
  obrys: [[16.3, 7.1], [15.2, 7.1], [15.2, 8.2], [12.3, 8.1], [12.2, 7.1], [10.9, 7.1], [10.9, 6.7], [0.2, 6.7], [-0.0, 0.0], [16.2, -0.0]],
st: { OM: 0xe9e8e4, SOK: 0x5f3a34, vs: 0.6, RAM: 0x57443a, KR: 0x74483e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 16.3, 0, 6.9, 3.9, 's', { r: 2.4, w: 2.9, ow: [1.1, 1.5], k: [[7, 3.6]] }]], T: [['N', 12, 3.3, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
