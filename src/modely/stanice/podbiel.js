// Podbiel: biela prízemná stanica s tmavými nárožiami, stredným štítom a hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const podbiel = blok({
  nazov: 'Podbiel', p: [194786604, 493038249], os: [-0.07570, -0.99713], podlazia: 1,
  obrys: [[21.9, 3.0], [21.9, 8.2], [0.0, 8.2], [-0.0, 3.0], [8.5, 3.0], [8.5, 0.0], [15.0, -0.0], [15.1, 3.0]],
st: { OM: 0xe6e4e0, SOK: 0x57443e, vs: 0.6, RAM: 0x57342a, KR: 0x7e4e42, LEM: 0x4a302a, DR: 0x4a302a, KM: 0xd9d4ca }, dl: 5,
  D: [[0, 21.9, 0.8, 8.2, 4, 's', { r: 2.6, pr: 0.5, w: 3, ow: [1.1, 1.6], on: { sam: 0x57403a }, k: [[4, 5], [18, 5]] }]], Q: [[8.4, 15.1, 'N', 4.2, 2.6, 6, { n: 1, m: 2 }]], T: [['N', 11.75, 4.15, 0.05, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0.8, 3.9, -1], [0.25, 8.2, 3.9, 1], [21.65, 0.8, 3.9, -1], [21.65, 8.2, 3.9, 1]], 0x57403a, 0.5); rohy([[8.7, 0.05, 4.1, -1], [14.8, 0.05, 4.1, -1]], 0x57403a); },
});
