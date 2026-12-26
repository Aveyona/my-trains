// Šúrovce: žltá prízemná stanica s hnedočervenou strechou, stredným štítom a krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const surovce = blok({
  nazov: 'Šúrovce', p: [177219546, 483277365], os: [-0.40587, 0.91393], podlazia: 1,
  obrys: [[20.4, 0.1], [20.4, 6.2], [9.5, 5.9], [2.7, 5.9], [-0.0, 5.9], [0.1, 0.1], [10.5, 0.1], [14.5, 0.0]],
st: { OM: 0xe9d28c, SOK: 0x8a5a4c, vs: 0.6, RAM: 0x57443a, KR: 0x7e4a42, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 20.4, 0.3, 6.1, 3.9, 's', { r: 2.2, w: 2.9, ow: [1.1, 1.5], k: [[4, 3.4], [14, 3.4]] }], [9.4, 14.6, 0, 6.1, 4.1, 'q', { r: 2.1, w: 2.8, ow: [1, 1.6] }]], T: [['N', 12, 3.85, 0, 1.7, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
