// Čata: žltá funkcionalistická stanica s plochými strechami rôznej výšky a zábradlím pred vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cata = blok({
  nazov: 'Čata', p: [186487974, 479561392], os: [0.23488, -0.97202], podlazia: 2,
  obrys: [[11.0, 10.7], [11.1, 12.2], [4.7, 12.1], [4.7, 10.5], [-0.0, 10.5], [0.0, 1.0], [4.2, 1.0], [4.2, 0.0], [11.3, 0.0], [11.3, 1.4], [15.1, 1.1], [15.0, 10.7]],
st: { OM: 0xe6c472, SOK: 0x8a7a5a, vs: 0.5, RAM: 0x6b4a3a, LEM: 0xd9b868, DR: 0x57342a, KM: 0xb5684a }, dl: 1.6,
  D: [[4.2, 15.1, 0.5, 10.7, 7.2, 'p', { n: 2, w: 2.8, ow: [1.2, 1.4], lh: 0.4, k: [[13, 8]] }], [0, 4.3, 1, 10.5, 3.7, 'p', { w: 2.6, ow: [1.6, 1.4], lh: 0.35 }], [11.4, 15.1, 1.1, 6, 8.3, 'p', { bez: 'NSZV', dv: 0, lh: 0.3 }]], T: [['N', 9.5, 4.1, 0.5, 1.8], ['N', 2.2, 3.35, 1, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
