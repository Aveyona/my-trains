// Valaská: béžová prízemná stanica s hnedou valbovou strechou a drevenou prístavbou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const valaska = blok({
  nazov: 'Valaská', p: [195731791, 488116568], os: [0.94674, -0.32199], podlazia: 1,
  obrys: [[0, 0], [15, 0], [15, 9], [0, 9]],
st: { OM: 0xd9c8a4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x74584a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 15, 0, 9, 3.8, 'v', { r: 2.6, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[5.0, 5.0], [10.0, 5.0]] }]],  T: [['N', 9.4, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
