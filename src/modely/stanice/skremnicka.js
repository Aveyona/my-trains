// Stará Kremnička: opustená stanica z červených tehál a svetlej omietky s hnedou strechou s polvalbami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const skremnicka = blok({
  nazov: 'Stará Kremnička', p: [188938960, 485999631], os: [0.39975, 0.91662], podlazia: 1,
  obrys: [[0.0, 10.2], [0.0, 0.0], [16.3, 0.0], [16.3, 10.2]],
st: { OM: 0xd9c2a8, SOK: 0x8a8276, vs: 0.6, RAM: 0x57443a, KR: 0x6f5448, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 2.6, lampy: 0,
  D: [[0, 16.3, 0, 10.2, 4.2, 'v', { r: 3.3, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[8, 6]], on: { sam: 0xa8503c } }]], T: [['N', 8, 3.6, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 4.1000000000000005, -1], [0.25, 10.2, 4.1000000000000005, 1], [16.05, 0, 4.1000000000000005, -1], [16.05, 10.2, 4.1000000000000005, 1]], 0xa8503c, 0.5);   for (const z of [-0.06, 10.2]) kv(0, 16.3, 3.9, 4.2, z, z + 0.06, 0xa8503c); },
});
