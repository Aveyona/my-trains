// Žakarovce: béžová stanica so svetlou plechovou sedlovou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const zakarovce = blok({
  nazov: 'Žakarovce', p: [209641464, 488693211], os: [0.97903, -0.20374], podlazia: 1,
  obrys: [[0, 0], [15, 0], [15, 7], [0, 7]],
st: { OM: 0xd3c4a4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0xa8a298, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 15, 0, 7, 3.8, 's', { r: 2.0, w: 2.9, ow: [1.1, 1.5], k: [[7.5, 3.9]] }]],  T: [['N', 9.4, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
