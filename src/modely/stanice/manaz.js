// Maňa zastávka: malá tehlová zastávka s plochou strechou a tmavými výklenkami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const manaz = blok({
  nazov: 'Maňa zastávka', p: [182640578, 481465060], os: [-0.47012, 0.88260], podlazia: 1,
  obrys: [[-0.0, 8.7], [0.0, -0.0], [6.3, 0.0], [6.0, 8.6]],
st: { OM: 0xc0705a, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x8a7a6e, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 6.2, 0, 8.7, 4.8, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 0, ow: [0.8, 0.7] }]], T: [['N', 3.1, 2.65, 0, 1.6]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); kv(0.6, 2.4, 0.03, 2.1, -0.06, 0, 0x332c28); kv(3.8, 5.6, 0.03, 2.1, -0.06, 0, 0x332c28); },
});
