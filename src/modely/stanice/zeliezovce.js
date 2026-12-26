// Želiezovce: svetlá stanica s plochou strechou: poschodový blok so šachovnicou okien a nízka hala s bielym čelom a názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zeliezovce = blok({
  nazov: 'Želiezovce', p: [186461342, 480440718], os: [-0.58911, -0.80805], podlazia: 2,
  obrys: [[30.4, 15.8], [-0.0, 15.8], [0.0, -0.0], [30.4, 0.0], [30.4, 13.1]],
st: { OM: 0xdedbd0, SOK: 0xb0684c, vs: 0.8, RAM: 0x6b3a30, LEM: 0xc9c6bb, DR: 0x57443a }, dl: 3.2,
  D: [[0, 30.4, 0, 15.8, 7.2, 'p', { n: 2, w: 3.1, ow: [1.6, 1.6], lh: 0.5 }], [30.4, 49.5, 3.2, 13.3, 3.9, 'p', { sk: 'N', w: 3.1, lh: 0.4 }]], K: [[30.4, 49.5, 0.2, 3.3, 3.3, 'k', { l: 0xe6e4dc, c: 0x8a867d, pod: 0xc9c4b6, st: 0x4a3a34, zs: 0.7, k: 4.6, h: 1.1, rs: 0.2 }]], T: [['N', 41, 3.9, 0.1, 4, undefined, { bg: '#5a93b8', fg: '#ffffff', h: 0.8 }], ['Z', 12, 5.6, 0, 3, undefined, { bg: '#5a93b8', fg: '#ffffff' }]],
});
