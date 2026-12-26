// Krivá: ružovohnedá zastávka s plochou strechou, presklenou stenou a veľkým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kriva = blok({
  nazov: 'Krivá', p: [194755131, 492880194], os: [0.90388, -0.42778], podlazia: 1,
  obrys: [[0.9, 4.0], [-0.0, 4.0], [0.0, 2.7], [0.9, 2.8], [1.0, -0.0], [13.0, 0.0], [13.1, 12.9], [0.8, 13.1]],
st: { OM: 0xb98a7c, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x7a3a34, KR: 0x57443a, LEM: 0x8a4c44, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0.9, 13, 0, 13, 4, 'p', { w: 2.9, ow: [1.4, 1.3], n: 1, sk: 'N', w: 3, lh: 0.9 }]], T: [['N', 7, 4.05, -0.35, 2.6]],
});
