// Šahy: žltá budova: poschodový stred so štítmi a nízke krídla so svetlosivou strechou, sokel z červených tehál.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sahy = blok({
  nazov: 'Šahy', p: [189569472, 480593099], os: [-0.97527, -0.22104], podlazia: 2,
  obrys: [[7.3, 10.8], [7.3, 10.2], [0.0, 10.2], [0.0, 0.6], [7.1, 0.6], [7.1, -0.0], [18.8, 0.0], [18.8, 0.6], [28.4, 0.6], [28.4, 10.2], [20.0, 10.2], [20.0, 10.8]],
st: { OM: 0xe9cf92, SOK: 0x9a4438, vs: 1.3, RAM: 0x5a3f34, KR: 0x9aa2a8, LEM: 0x6b4a3c }, dl: 7,
  D: [[7.2, 20, 0, 10.8, 7, 'q', { r: 3, w: 2.8, k: [[17, 6]] }], [0, 7.2, 0.6, 10.2, 3.9, 's', { r: 3 }], [20, 28.4, 0.6, 10.2, 3.9, 's', { r: 3 }]],
  T: [['Z', 5.4, 4.2, 0, 3], ['N', 13.6, 4.4, 0, 3.4]],
});
