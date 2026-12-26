// Slovenská Ľupča-Príboj: otvorená biela čakáreň s tmavou plochou strechou a širokými výrezmi ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const priboj = blok({
  nazov: 'Slovenská Ľupča-Príboj', p: [192374938, 487465246], os: [-0.98417, -0.17723], podlazia: 1,
  obrys: [[0.0, 6.6], [0.0, 0.0], [3.7, 0.0], [3.8, 0.6], [18.6, 0.7], [18.6, 6.6]],
st: { OM: 0xe6e4de, SOK: 0xa09a90, vs: 0.3, RAM: 0x57504a, LEM: 0x3a302c, DR: 0x57443a }, dl: 3.6, lampy: 0,
  D: [[0, 18.6, 0.4, 6.6, 3.1, 'p', { bez: 'NSZV', dv: 0, pe: 0.8, lh: 0.35 }], [0, 3.7, 0, 0.5, 3, 'p', { bez: 'NSZV', dv: 0, pe: 0.1 }]], T: [['N', 12, 2.55, 0.35, 5.2, 'SLOVENSKÁ ĽUPČA - PRÍBOJ', { h: 0.55 }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const T = 0x2f2c29; for (const [a, b, y] of [[3.9, 7.4, 0.02], [8.4, 12.4, 0.95], [12.8, 17.3, 0.95]]) { kv(a, b, y, 2.2, 0.33, 0.4, T); kv(a + 0.15, b - 0.15, y + 0.1, 2.1, 0.3, 0.34, y > 0.5 ? 0x3f4442 : 0x8a5a48); } for (const [a, b, y0, y1, c] of [[9, 15.4, 0.15, 0.85, 0x5f8fb8], [9.6, 14.8, 0.3, 0.7, 0xe6e6e6], [0.4, 3.3, 0.5, 2.1, 0x6fa87c], [0.8, 2.9, 0.8, 1.8, 0xe4e2da]]) { const z = a < 5 ? 0 : 0.4, q = c > 0xe00000 ? 0.05 : 0.03; for (let x = a, i = 0; x < b - 0.3; x += 0.62, i++) kv(x, x + 0.5, y0 + (i % 3) * 0.06, y1 - ((i + 1) % 3) * 0.08, z - q, z, c); } },
});
