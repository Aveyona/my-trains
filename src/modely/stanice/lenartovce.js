// Lenartovce: sivá betónová poschodová stanica s plochou strechou, pásom okien a názvom na streche.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lenartovce = blok({
  nazov: 'Lenartovce', p: [203268713, 483024657], os: [0.98672, 0.16243], podlazia: 2,
  obrys: [[15.8, 14.6], [15.8, 14.3], [6.9, 14.3], [6.9, 14.7], [-0.0, 14.7], [0.0, 0.3], [16.2, 0.3], [16.2, 0.0], [32.4, 0.0], [32.4, 2.0], [34.7, 2.0], [34.7, 0.6], [39.0, 0.6], [39.0, 14.6]],
st: { OM: 0xb9b5aa, SOK: 0x7a756c, vs: 0.6, RAM: 0xcac6ba, LEM: 0xa39f94, DR: 0x57504a }, dl: 5,
  D: [[0, 39, 0.4, 14.6, 8, 'p', { n: 2, w: 3, ow: [1.7, 1.7], lh: 0.9 }], [6.9, 32, 0.2, 0.6, 3.6, 'p', { sk: 'N', w: 3, dv: 0, pe: 0.02, lh: 0.1 }]], T: [['N', 24, 9.2, 0.6, 9, undefined, { bg: '#b9b5aa', fg: '#33302c', h: 1.1 }]],
});
