// Paprad: žltkastá prízemná stanica so sivou stanovou strechou a dvoma vysokými komínmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const paprad = blok({
  nazov: 'Paprad', p: [176440572, 487806368], os: [-0.81910, -0.57365], podlazia: 1,
  obrys: [[13.2, 0.0], [13.2, 8.6], [0.0, 8.6], [0.0, 0.0]],
st: { OM: 0xe9d9ae, SOK: 0x8a7a68, vs: 0.6, RAM: 0x8a4438, KR: 0x8f8c86, LEM: 0x57443a, DR: 0x57342a, KM: 0x9a4a38 }, dl: 4.6,
  D: [[0, 13.2, 0, 8.6, 4, 'v', { r: 3, pe: 0.7, w: 3, ow: [1.1, 1.6], k: [[5, 4.3], [8.5, 4.3]] }]], Q: [[4.4, 8.8, 'N', 4, 1.9, 4, { n: 1, m: 1 }]], T: [['N', 6.6, 3.7, -0.75, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
