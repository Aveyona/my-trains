// Vernár: žlto-biela horská stanica s červenými pásmi, hnedou strechou a krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vernar = blok({
  nazov: 'Vernár', p: [202366349, 488822267], os: [-0.68020, 0.73303], podlazia: 1,
  obrys: [[14.6, 11.0], [5.8, 11.2], [5.8, 8.5], [0.0, 8.5], [0.1, 0.5], [14.6, 0.0]],
st: { OM: 0xe9c878, SOK: 0x8a3a34, vs: 0.6, RAM: 0x57443a, KR: 0x74483e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[5.7, 14.6, 0.2, 11.1, 4.2, 'v', { r: 2.8, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[10, 5]] }], [0, 5.8, 2.2, 8.5, 4, 'v', { r: 2.1, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[3, 5]] }]], K: [[0, 5.7, 0.4, 2.3, 3.2, 'p', { c: 0x74483e, st: 0x7a302c, k: 2.7, dy: 0.4 }]], T: [['N', 10.2, 3.4, 0.2, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const z of [0.14, 11.1]) kv(5.7, 14.6, 3.85, 4.1, z, z + 0.06, 0xa8483c);   for (const z of [0.14, 11.1]) kv(5.7, 14.6, 1.0, 1.2, z, z + 0.06, 0xeeeae0); },
});
