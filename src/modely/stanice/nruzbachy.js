// Nižné Ružbachy: krémová stanica s plochou strechou: poschodová kocka, presklený výklenok a nízka časť s prístreškom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nruzbachy = blok({
  nazov: 'Nižné Ružbachy', p: [205786842, 492764996], os: [-0.41949, 0.90776], podlazia: 2,
  obrys: [[16.9, -0.0], [21.8, 0.0], [21.8, 1.0], [34.8, 0.9], [34.8, 9.7], [23.2, 9.7], [23.2, 11.8], [-0.0, 11.8], [0.0, 3.4], [16.9, 3.4]],
st: { OM: 0xe6dcb8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x9a3a34, KR: 0x57443a, LEM: 0x9a5a4c, DR: 0x57342a, KM: 0x9a5444 }, dl: 5,
  D: [[21.8, 34.8, 1, 9.7, 6.8, 'p', { w: 2.9, ow: [1.4, 1.3], n: 2, lh: 0.35, k: [[25, 7]] }], [0, 21.9, 3.4, 11.8, 3.7, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 3 }], [24, 30, 0, 1.1, 3.2, 'p', { w: 2.9, ow: [1.4, 1.3], sk: 'N', dv: 0 }]], K: [[0, 16.9, 0.8, 3.5, 3.4, 'k', { l: 0x8a4a40, c: 0x8a867d, pod: 0xb5ae9e, st: 0x57443a, zs: 1.3, k: 4, h: 0.45 }]], T: [['N', 28, 4.05, 1, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
