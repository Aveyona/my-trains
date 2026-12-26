// Čamovce: biela prízemná zastávka s plochou strechou a otvorenou čakárňou so stĺpmi ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const camovce = blok({
  nazov: 'Čamovce', p: [198892366, 482505979], os: [0.89913, 0.43768], podlazia: 1,
  obrys: [[0.0, 6.3], [0.0, -0.0], [12.5, -0.0], [12.5, 6.3]],
st: { OM: 0xeceae2, SOK: 0xa8a294, vs: 0.3, RAM: 0x7a6a58, LEM: 0x7a6048, DR: 0x57443a }, dl: 3,
  D: [[0, 12.5, 0, 6.3, 3.3, 'p', { bez: 'N', dv: 0, w: 3.4, ow: [1.1, 0.9], pe: 0.2, lh: 0.3 }]], T: [['N', 9.6, 3.0, 0, 3]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const [a, b] of [[0.7, 3], [3.5, 5.8], [6.3, 8.6]]) { kv(a, b, 0.05, 2.6, -0.04, 0, 0x4a4640); kv(a, b, 2.6, 2.7, -0.08, 0, 0xd9d4c8); } S.okno('N', 0, 10.4, F + 1.7, 1.3, 1.1, { n: 2 }); },
});
