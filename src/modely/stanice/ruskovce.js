// Ruskovce: svetloružová prízemná stanica so sivou strechou a tromi komínmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ruskovce = blok({
  nazov: 'Ruskovce', p: [181973447, 487480301], os: [0.95094, 0.30937], podlazia: 1,
  obrys: [[0.0, 6.3], [0.3, 0.3], [16.5, -0.0], [16.5, 6.3]],
st: { OM: 0xe2cdbc, SOK: 0x9a8a7e, vs: 0.6, RAM: 0x7a5a4a, KR: 0x7c746c, LEM: 0x57443a, DR: 0x57382c, KM: 0x7a4438 }, dl: 3.8,
  D: [[0.1, 16.5, 0, 6.3, 3.8, 's', { r: 2, w: 3.4, ow: [1, 1.5], k: [[5, 3.2], [9, 3.2], [12, 3.2]] }]], T: [['N', 10.6, 3.2, 0, 1.8]],
});
