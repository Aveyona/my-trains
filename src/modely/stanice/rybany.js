// Rybany: žltá stanica: poschodová budova s červenými kvetináčmi v oknách a nízke krídlo so zelenou strieškou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rybany = blok({
  nazov: 'Rybany', p: [182614605, 486692108], os: [0.26818, 0.96337], podlazia: 2,
  obrys: [[21.6, 1.2], [21.6, 3.2], [32.4, 3.3], [32.5, 6.9], [34.4, 7.0], [34.4, 9.2], [32.4, 9.2], [32.5, 13.2], [0.1, 13.2], [0.0, 1.1], [13.7, 1.3], [13.8, -0.0], [18.9, 0.1], [18.8, 1.2]],
st: { OM: 0xe9cf90, SOK: 0x8a7a66, vs: 0.6, RAM: 0x3f4f44, KR: 0x57504a, LEM: 0x3f4a42, DR: 0x3f3a34, KM: 0xb5684a }, dl: 4,
  D: [[21.6, 32.4, 3.3, 13.2, 7, 'v', { r: 1.4, pe: 0.6, n: 2, w: 3.2, ow: [1.2, 1.4], k: [[27, 8]] }], [0, 21.7, 3.2, 13.2, 3.8, 'p', { w: 3, ow: [1.4, 1.5], dv: 3 }]], K: [[0, 21.6, 0.2, 3.3, 3.3, 'k', { l: 0x3f5f4a, c: 0x8a867d, pod: 0xc9bca0, st: 0x57504a, zs: 0.7, k: 4.2, h: 0.45 }]], T: [['N', 11, 3.55, 0.15, 2.6], ['V', 8, 4.05, 32.4, 2.6]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const x of [23.5, 27, 30.5]) kv(x - 0.7, x + 0.7, 4.25, 4.5, 3, 3.3, 0x9a3a34); },
});
