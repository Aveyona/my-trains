// Košeca: béžová stanica s mohutnou hnedou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const koseca = blok({
  nazov: 'Košeca', p: [182579828, 490146607], os: [0.80621, -0.59163], podlazia: 1,
  skryte: [[-32.2, -16.2], [58.0, -0.6], [58.6, -15.5], [-40.3, -1.1]],
  obrys: [[0, 0], [20, 0], [20, 11], [0, 11]],
st: { OM: 0xd3bc94, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x5f4e48, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 20, 0, 11, 3.8, 'v', { r: 4.2, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[10.0, 6.1]] }]],  T: [['N', 12.6, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
