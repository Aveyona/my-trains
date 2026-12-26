// Rochovce: sivá stanica so štítom, okrúhlym okienkom a sivou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const rochovce = blok({
  nazov: 'Rochovce', p: [202953701, 487011313], os: [-0.80415, -0.59442], podlazia: 1,
  obrys: [[0, 0], [10, 0], [10, 8], [0, 8]],
st: { OM: 0xb8b2a6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b645e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 10, 0, 8, 3.8, 'q', { r: 2.9, w: 2.9, ow: [1.1, 1.5], k: [[3.7, 4.4], [7.1, 4.4]] }]],  T: [['N', 5.0, 3.65, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [8, 1]]) S.b.rod([5.0, F + 5.0, z + s * 0.02], [5.0, F + 5.0, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
