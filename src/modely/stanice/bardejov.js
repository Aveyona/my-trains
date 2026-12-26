// Bardejov: veľká odbavovacia hala s béžovým pásom, presklením a dlhými betónovými prístreškami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bardejov = blok({
  nazov: 'Bardejov', p: [212826983, 492966537], os: [-0.12414, 0.99226], podlazia: 2,
  skryte: [[0.1, -18.2], [-5.4, -6.4]],
  obrys: [[-0.0, 24.1], [0.0, 1.0], [0.0, 0.4], [0.5, 0.1], [22.4, 0.1], [27.1, 0.1], [27.4, 0.4], [27.4, 1.4], [30.2, 1.4], [30.2, 0.5], [30.5, 0.0], [36.5, -0.0], [36.9, 0.3], [37.0, 18.0], [37.8, 19.0], [37.8, 21.4], [37.0, 21.5], [37.0, 24.4], [36.5, 24.6], [30.5, 24.6], [30.3, 24.2], [30.2, 23.3], [27.9, 23.3], [28.0, 24.1], [27.5, 24.7], [22.8, 24.7], [0.4, 24.7], [0.0, 24.3]],
st: { OM: 0xd9ccae, SOK: 0x8a7a66, vs: 0.6, RAM: 0xd6d2c8, LEM: 0xc6b896, DR: 0x57443a }, dl: 6,
  D: [[0, 37, 0.2, 24.6, 7.6, 'p', { sk: 'NS', w: 3.1, lh: 1.7, pe: 0.5, bez: 'ZV', dv: 0 }]], K: [[-45, 45, -15, -9.4, 4, 'k', { l: 0xb5aea2, c: 0x8a867d, pod: 0xb5aea2, st: 0x9a948a, zs: -12.2, k: 9, h: 0.6, rs: 0.25 }], [-2, 39, 24.6, 29, 4, 'k', { l: 0x7aa87c, c: 0x8a867d, pod: 0xb5aea2, st: 0x8a8278, zs: 28.2, k: 7, h: 0.9 }]], T: [['N', 18.5, 8.45, -0.35, 9, undefined, { bg: '#c6b896', fg: '#2f3a57', h: 1.3 }], ['S', 18.5, 8.45, 25.15, 9, undefined, { bg: '#c6b896', fg: '#2f3a57', h: 1.3 }]],
});
