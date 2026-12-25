// Moldava nad Bodvou: nízka plochá budova s veľkými oknami a hnedým prestrešením na stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const moldava = blok({
  nazov: 'Moldava nad Bodvou', p: [210032851, 486012121], os: [-0.43891, -0.89853], podlazia: 1,
  skryte: [[31.8, -6.6]],
  obrys: [[57.6, 12.9], [41.2, 12.9], [41.2, 15.0], [31.5, 15.0], [27.2, 15.0], [27.2, 12.8], [-0.0, 12.8], [0.0, 0.0], [10.2, 0.0], [16.0, 0.1], [17.3, 0.1], [18.5, 0.1], [29.7, 0.0], [31.6, 0.0], [33.3, 0.0], [57.6, 0.0]],
st: { OM: 0xc9c0ac, SOK: 0x6b625a, RAM: 0x5a4238, LEM: 0x5f4438 }, dl: 9,
  D: [[0, 57.6, 0, 12.9, 4.3, 'p', { ow: [2.4, 2.1], w: 3.2 }], [27.2, 41.2, 12.9, 15, 4.9, 'p', { ow: [2, 2.6], w: 2.6, n: 1 }]],
  K: [[0, 57.6, -8.7, -5.2, 3.7, 'k', { l: 0x6b4a3c, st: 0x6b4a3c, zs: -6.9, k: 5.4 }], [16, 18.5, -5.3, 0, 3.7, 'k', { l: 0x6b4a3c, st: 0x6b4a3c, k: 3, sv: 0 }], [29.7, 33.3, -5.3, 0, 3.7, 'k', { l: 0x6b4a3c, st: 0x6b4a3c, k: 3, sv: 0 }]], T: [['N', 24, 3.7, -8.7, 7], ['S', 34, 4.4, 15, 6]],
});
