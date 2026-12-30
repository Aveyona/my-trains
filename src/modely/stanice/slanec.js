// Slanec: béžová stanica s oranžovou strechou: poschodová časť na kraji, stredný štít s názvom a prízemné krídlo.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const slanec = blok({
  nazov: 'Slanec', p: [214885522, 486436704], os: [0.52087, 0.85363], podlazia: 1,
  obrys: [[17.9, 1.6], [17.9, 0.0], [25.2, -0.0], [25.2, 1.5], [38.4, 1.5], [38.4, 0.5], [41.7, 0.5], [41.7, 6.9], [40.2, 7.0], [40.2, 12.4], [20.1, 12.4], [20.1, 14.8], [14.1, 14.7], [14.1, 12.4], [0.0, 12.5], [-0.0, 7.7], [2.1, 7.7], [2.2, 1.6]],
st: { OM: 0xe6dcc2, SOK: 0x8a7a68, vs: 0.6, RAM: 0x57443a, KR: 0xb0583a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 5,
  D: [[0, 30.2, 1.6, 12.4, 4.2, 'v', { r: 3.2, h1: 0.1, pe: 0.7, w: 3.1, ow: [1.3, 1.6], k: [[9, 7]] }], [30, 41.7, 1, 12.4, 9.1, 'v', { r: 2.7, pe: 0.6, n: 2, w: 3, ow: [1.2, 1.5] }]], Q: [[17.9, 25.2, 'N', 4.4, 2.9, 7, { n: 1, m: 3 }]], T: [['N', 21.55, 4.3, 0.85, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
