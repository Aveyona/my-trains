// Bratislava-Vinohrady: biela kocka s presklenou stenou ku koľaji a modrým názvom, okolo nej prístrešky nástupíšť.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bavinohrady = blok({
  nazov: 'Bratislava-Vinohrady', p: [171339364, 481868290], os: [-0.93124, 0.36439], podlazia: 1,
  skryte: [[33.6, 6.6], [20.0, -2.3], [22.1, -16.7], [35.6, 32.4], [22.4, 19.0], [-122.6, -96.1]],
  obrys: [[17.7, 10.1], [17.7, 14.0], [0.0, 14.0], [0.0, 5.6], [0.0, 0.0], [17.7, 0.0], [17.7, 3.7]],
st: { OM: 0xeceeee, SOK: 0xb5b8b8, vs: 0.3, RAM: 0x57636b, LEM: 0xe2e4e4, DR: 0x3a444a }, dl: 3, lampy: 0,
  D: [[0, 17.7, 0, 14, 4.8, 'p', { n: 1, sk: 'NS', bez: 'ZV', w: 2.8, dv: 0, lh: 0.7, pe: 0.15 }]], K: [[17.7, 37.6, 0, 15, 3.8, 'k', { l: 0x8a4438, c: 0x7a7a78, pod: 0xb5aea2, st: 0x57443c, zs: 3, k: 6, h: 0.6 }], [18.4, 74.4, -20.2, -15.2, 3.7, 'k', { l: 0x8a4438, c: 0x7a7a78, pod: 0xb5aea2, st: 0x57443c, zs: -16.8, k: 8, h: 0.6 }]], T: [['N', 9, 4.95, -0.15, 5, undefined, { h: 0.7 }]],
});
