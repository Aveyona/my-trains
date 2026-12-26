// Pohorelá: biela poschodová kocka stanice s plochou strechou a dlhým červenohnedým prístreškom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pohorela = blok({
  nazov: 'Pohorelá', p: [200140842, 488520830], os: [-0.98224, -0.18762], podlazia: 2,
  obrys: [[-0.0, 12.0], [0.1, 0.0], [11.1, 0.0], [11.1, 6.8], [7.7, 6.9], [7.8, 12.1]],
st: { OM: 0xe0dfda, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0xb5b2aa, DR: 0x57342a, KM: 0x9a5444 }, dl: 5,
  D: [[0, 12.1, 0, 7, 6.8, 'p', { w: 2.9, ow: [1.4, 1.3], n: 2, lh: 0.4 }]], K: [[12.1, 26, 0.4, 6.4, 3.4, 'k', { l: 0x8a3f36, c: 0x8a867d, pod: 0xb5ae9e, st: 0x7a3a34, zs: 0.9, k: 3.6, h: 0.5 }]], T: [['N', 6, 4.05, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
