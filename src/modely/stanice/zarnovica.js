// Žarnovica: biela stanica s hnedými tehlovými nárožiami a šambránami, poschodový štít a dlhé prízemné krídlo.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zarnovica = blok({
  nazov: 'Žarnovica', p: [187278096, 484860253], os: [-0.16705, 0.98595], podlazia: 2,
  obrys: [[20.4, 9.8], [0.1, 9.8], [-0.0, 0.1], [20.2, -0.0]],
st: { OM: 0xeeede8, SOK: 0x6b3a30, vs: 0.8, RAM: 0x57302a, KR: 0x8a4c3c, LEM: 0x4a2c26, DR: 0x4a2c26, KM: 0x8a4a3c }, dl: 3.6, dlx: [-2, 36.8],
  D: [[21, 34.8, 0, 11.6, 7.2, 's', { r: 3.3, n: 2, w: 2.8, ow: [1, 1.7], on: { sam: 0x6b3a30 } }], [0, 21.1, 0.1, 9.8, 4.4, 's', { r: 2.9, pr: 0.7, w: 3, ow: [1, 1.7], on: { sam: 0x6b3a30 } }]], Q: [[23.4, 32.6, 'N', 7.2, 3.4, 6, { n: 2, m: 3 }]], T: [['N', 28, 4.15, -0.75, 3.4]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[21.3, 0, 7.1, -1], [34.5, 0, 7.1, -1], [23.7, -0.75, 7.1, -1], [32.3, -0.75, 7.1, -1], [0.3, 0.1, 4.3, -1], [0.3, 9.8, 4.3, 1], [21.3, 11.6, 7.1, 1], [34.5, 11.6, 7.1, 1]], 0x6b3a30, 0.6); },
});
