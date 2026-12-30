// Malá Lodina: krémový trojpodlažný blok s plochou strechou a nízka hala s tmavým prestrešením.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const mlodina = blok({
  nazov: 'Malá Lodina', p: [211344498, 488739256], os: [-0.88562, -0.46442], podlazia: 3,
  obrys: [[42.4, 0.0], [42.3, 16.5], [36.0, 16.5], [36.0, 19.6], [27.0, 19.6], [27.1, 16.2], [-0.0, 16.2], [0.0, 2.6], [22.8, 2.7], [22.8, 0.0]],
st: { OM: 0xefe4c4, SOK: 0x9a9484, RAM: 0x8a4a3a, LEM: 0x57504a }, dl: 1.6,
  D: [[-9.9, 0, 2.6, 16.2, 9.3, 'p', { n: 3, w: 3, lem: 0xd9cfae, dv: 0 }], [0, 42.4, 2.7, 16.3, 4, 'p', { ow: [2, 1.9], w: 3.2 }], [27, 36, 16.3, 19.6, 3.8, 'p']],
  K: [[0, 42.4, 0, 2.7, 3.6, 'k', { l: 0x4a4440, pod: 0x6b5f54, st: 0x4a4440, zs: 0.6, k: 5, h: 0.5 }]], T: [['N', -5, 4.3, 2.6, 6], ['N', 22, 3.85, 0, 5]],
});
