// Čaňa: výstavná stanica s tehlovými šambránami: poschodový stred so štítom, nízke krídla a tmavý prístrešok.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cana = blok({
  nazov: 'Čaňa', p: [213099147, 486096156], os: [-0.42662, -0.90443], podlazia: 2,
  obrys: [[30.0, 2.2], [30.0, 13.3], [22.5, 13.3], [22.5, 15.1], [6.0, 15.1], [6.0, 12.7], [-0.0, 12.7], [0.0, 5.4], [0.0, 2.1], [7.1, 2.1], [7.1, 0.0], [23.6, 0.0], [23.6, 2.2]],
st: { OM: 0xdccfae, SOK: 0x6b4a3c, vs: 0.8, RAM: 0xe6e0d0, KR: 0xa04c38, LEM: 0x4a2f28, DR: 0x4a302a, KM: 0xc9c0b0 }, dl: 4.6,
  D: [[7.1, 23.5, 0, 14.5, 7.4, 'v', { r: 3.4, pe: 0.8, n: 2, w: 2.8, ow: [1.2, 1.8], on: { sam: 0x7a4c3c }, k: [[10, 7], [20, 7]] }], [0, 7.2, 2.1, 12.7, 4.2, 's', { r: 2.6, w: 2.8, on: { sam: 0x7a4c3c } }], [23.4, 30, 2.2, 13.3, 4.2, 's', { r: 2.6, w: 2.8, on: { sam: 0x7a4c3c } }]], Q: [[10.6, 20, 'N', 7.4, 2.7, 6, { n: 2, m: 3 }]], K: [[0, 30, -3.4, -0.7, 3.4, 'p', { c: 0x4a3a34, st: 0x4a2f28, k: 4.2, dy: 0.5 }]], T: [['N', 15.3, 4.75, -0.78, 2.6]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; const C = 0x7a4c3c; rohy([[7.4, 0, 7.3, -1], [23.2, 0, 7.3, -1], [10.9, -0.75, 7.3, -1], [19.7, -0.75, 7.3, -1], [7.4, 14.5, 7.3, 1], [23.2, 14.5, 7.3, 1]], C, 0.6); for (const z of [14.5]) kv(7.1, 23.5, 3.5, 3.8, z, z + 0.07, C); },
});
