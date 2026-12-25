// Nová Vieska: biela moderná zastávka s dlhým prestrešením na hnedých stĺpoch a poschodovým blokom vzadu.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nvieska = blok({
  nazov: 'Nová Vieska', p: [184607261, 478686878], os: [0.88925, 0.45742], podlazia: 2,
  obrys: [[0.0, 0.0], [25.3, 0.0], [25.3, 14.5], [15.1, 14.5], [15.1, 9.9], [0.0, 9.9]],
st: { OM: 0xe9e8e3, SOK: 0x7a746a, RAM: 0x4f3f38, LEM: 0xd3d1c9, DR: 0x4a3a34, KM: 0x9a5444 }, dl: 9.8,
  D: [[0, 25.3, 3.4, 9.9, 3.9, 'p', { w: 3, ow: [1.7, 1.5] }], [13.2, 25.3, 5, 14.5, 7, 'p', { w: 3, k: [[15, 8]], bez: 'N' }]], K: [[0, 25.3, 0, 3.5, 3.4, 'k', { l: 0xe9e8e3, c: 0x8a867c, pod: 0xd9d6cc, st: 0x4f3f38, zs: 0.5, k: 4, h: 0.9, rs: 0.2 }]], T: [['N', 12.6, 3.85, 0, 5]],
});
