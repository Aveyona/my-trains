// Horovce: malý biely prízemný domček so sivou sedlovou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const horovce = blok({
  nazov: 'Horovce', p: [182574020, 490508557], os: [-0.69328, 0.72067], podlazia: 1,
  obrys: [[12.5, 0.0], [12.4, 6.2], [0.1, 6.2], [-0.0, 0.0]],
st: { OM: 0xe3e2dc, SOK: 0x9a988f, RAM: 0x57504a, KR: 0x8a8880, LEM: 0x4f4a44, KM: 0x9a4a3c }, dl: 5.6,
  D: [[0, 12.5, 0, 6.2, 3.6, 's', { r: 2.2, w: 2.8, k: [[8, 3]] }]], T: [['N', 10.6, 3.3, -0.6, 2.6]],
});
