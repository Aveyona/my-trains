// Demjata obec: béžová zastávka s plochou strechou: vyššia kocka a nízka krytá časť.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const demjatao = blok({
  nazov: 'Demjata obec', p: [213126887, 491076006], os: [0.37480, -0.92711], podlazia: 2,
  obrys: [[3.8, 1.4], [4.0, 3.4], [17.9, 3.2], [18.0, -0.0], [25.4, 0.0], [25.3, 12.6], [17.9, 12.5], [17.9, 9.9], [0.0, 9.9], [0.2, 1.3]],
st: { OM: 0xd6c6a4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0xb0a07c, DR: 0x57342a, KM: 0x9a5444 }, dl: 3.4, lampy: 0,
  D: [[17.9, 25.4, 0, 12.6, 6.4, 'p', { w: 2.9, ow: [1.4, 1.3], n: 2, lh: 0.35, k: [[23, 8]] }], [0, 18, 3.2, 9.9, 3.6, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 3 }]], K: [[0, 17.9, 1.2, 3.3, 3.3, 'k', { l: 0x8a7a60, c: 0x8a867d, pod: 0xb5ae9e, st: 0xd6c6a4, zs: 1.7, k: 3.6, h: 0.45 }]], T: [['N', 21.6, 4, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
