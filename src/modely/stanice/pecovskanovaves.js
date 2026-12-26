// Pečovská Nová Ves: biela stanica so sivou plechovou strechou, dvoma komínmi a okienkom v štíte.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const pecovskanovaves = blok({
  nazov: 'Pečovská Nová Ves', p: [210416967, 491202536], os: [-0.91968, -0.39267], podlazia: 1,
  obrys: [[0, 0], [12, 0], [12, 6], [0, 6]],
st: { OM: 0xeae8e2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x8a9298, LEM: 0x57342a, DR: 0x4a3630, KM: 0x9a5444 }, dl: 4,
  D: [[0, 12, 0, 6, 3.8, 's', { r: 1.7, w: 2.9, ow: [1.1, 1.5], k: [[4.0, 3.3], [8.0, 3.3]] }]],  T: [['N', 7.6, 3.15, 0, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
