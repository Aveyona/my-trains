// Devínska Nová Ves: žltá budova s modrými oblúkovými strechami, vedľa nej trojpodlažný žltý blok.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dnv = blok({
  nazov: 'Devínska Nová Ves', p: [169768133, 482188233], os: [-0.44637, -0.89485], podlazia: 2,
  skryte: [[21.6, -3.9]],
  obrys: [[0.1, 12.3], [0.3, 0.0], [8.8, 0.0], [18.4, 0.2], [27.1, 0.3], [69.7, 0.3], [69.5, 14.1], [57.0, 13.9], [57.0, 13.6], [27.7, 13.4], [27.6, 19.4], [20.8, 19.3], [20.7, 21.2], [7.6, 21.0], [7.6, 15.7], [7.6, 12.9], [-0.0, 12.8]],
st: { OM: 0xeccb7a, SOK: 0x8f897d, RAM: 0xefefea, LEM: 0x2f6fae, KR: 0x2f6fae, DR: 0x3f6f9a }, dl: 8,
  D: [[27.1, 69.7, 0.3, 13.8, 6.8, 'o', { r: 1.9, w: 2.7, ow: [1.8, 1.7] }], [0.2, 27.1, 0, 13.2, 5, 'p', { ow: [2.2, 1.9], w: 3.4 }], [7.6, 20.7, 13.2, 21, 7.7, 'p', { sk: 'S', w: 2.6 }], [-22.5, 0.2, -1.4, 12.1, 9.7, 'p', { n: 3, w: 3 }]],
  K: [[0.4, 41.5, -7.6, -2.8, 4.1, 'k', { l: 0x2f6fae, c: 0x5f7f9a, pod: 0xd9d9d4, st: 0x8d9498, zs: -5.2, k: 6.8, h: 0.45 }]], T: [['N', 48, 7.3, 0.3, 7], ['S', 14.2, 5.4, 21, 6.4]],
});
