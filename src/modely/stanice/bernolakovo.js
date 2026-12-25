// Bernolákovo: dlhá žltá prízemná stanica s hnedou strechou a dvoma štítmi ku koľajam.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bernolakovo = blok({
  nazov: 'Bernolákovo', p: [173058061, 481977022], os: [0.97844, -0.20653], podlazia: 1,
  obrys: [[-0.0, 0.0], [0.0, 10.7], [14.1, 10.7], [40.8, 10.7], [40.8, 0.0]],
st: { OM: 0xecd273, SOK: 0x8a8478, vs: 0.8, RAM: 0xf0ede2, KR: 0x7a4c3e, LEM: 0x4f332a, KM: 0x9a5a48 }, dl: 5.4,
  D: [[0, 40.8, 0.7, 10.7, 4.1, 's', { r: 3, w: 2.9, k: [[14, 5], [21, 7], [33, 5]] }]], Q: [[9, 16.5, 'N', 4.4, 2.8, 5, { n: 1, m: 3 }], [25, 32.5, 'N', 4.4, 2.8, 5, { n: 1, m: 3 }]], T: [['N', 20.8, 3.45, 0.1, 4.6], ['Z', 5.7, 4.6, 0, 4]],
});
