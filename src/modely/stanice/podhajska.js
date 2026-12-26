// Podhájska: tyrkysová stanica zo 70. rokov: poschodový blok, nízke krídlo a presklená hala s krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const podhajska = blok({
  nazov: 'Podhájska', p: [183447952, 481029097], os: [-0.99065, 0.13640], podlazia: 2,
  obrys: [[57.9, 12.3], [45.5, 12.3], [45.5, 13.0], [33.7, 13.0], [33.7, 13.3], [-0.0, 13.3], [0.0, 3.0], [9.5, 3.0], [9.5, 3.9], [19.4, 3.9], [20.6, 2.1], [28.7, 2.0], [28.6, 2.9], [33.0, 3.0], [33.0, 0.4], [33.5, 0.4], [33.4, -0.0], [45.5, 0.1], [45.5, 0.9], [57.9, 0.9]],
st: { OM: 0x6fa3a4, SOK: 0x57686c, vs: 0.5, RAM: 0x3a6f94, LEM: 0xd9d8ce, DR: 0x3a6f94 }, dl: 3,
  D: [[33, 45.5, 0, 13, 7.2, 'p', { n: 2, w: 3, ow: [1.7, 1.5], c: 0xb9bdae }], [45.5, 57.9, 0.9, 12.3, 3.8, 'p', { w: 2.6, ow: [1.6, 1.6] }], [0, 33, 3, 13.3, 4.4, 'p', { sk: 'NS', w: 2.9, lh: 0.9 }]], K: [[2, 33, 0.2, 3.1, 3.7, 'k', { l: 0xd9d8ce, c: 0x8a867d, pod: 0xd9d4c6, st: 0x3a6f94, zs: 0.7, k: 4.4, h: 0.6 }]], T: [['N', 24, 5, 2.95, 6, undefined, { bg: '#e2e4de', fg: '#2f6a86', h: 1.1 }], ['S', 16, 4.95, 13.35, 11, 'ŽELEZNIČNÁ STANICA PODHÁJSKA', { bg: '#e2e4de', fg: '#2f6a86', h: 0.9 }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const [z0, z1] of [[-0.05, 0], [13, 13.05]]) for (const [y0, y1] of [[0.5, 1.3], [3.4, 4.6], [6.6, 7]]) kv(33.4, 45.1, y0, y1, z0, z1, 0x57868f); },
});
