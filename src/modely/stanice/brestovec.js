// Brestovec: žltkastá prízemná stanica s hnedou stanovou strechou a podstienkom na mohutných drevených stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const brestovec = blok({
  nazov: 'Brestovec', p: [175577836, 487860387], os: [-0.71640, -0.69769], podlazia: 1,
  obrys: [[24.3, 0.0], [24.3, 9.8], [13.7, 9.8], [13.7, 11.3], [6.5, 11.3], [6.5, 9.4], [0.0, 9.5], [-0.0, 0.0]],
st: { OM: 0xead9ac, SOK: 0x8a7a66, vs: 0.6, RAM: 0x57443a, KR: 0x7e5a4a, LEM: 0x57382c, DR: 0x57342a, KM: 0xb5a898 }, dl: 5,
  D: [[0, 24.3, 2.6, 10, 4, 'v', { r: 3, pe: 0.8, w: 3, ow: [1.3, 1.6], dv: 3, k: [[11, 6]] }], [0, 9, 0, 2.7, 3.9, 'p', { w: 3, ow: [1.3, 1.6], dv: 0 }]], K: [[9, 24.3, -0.1, 2.7, 3.3, 'p', { c: 0x7e5a4a, st: 0x6b3f30, k: 3.6, dy: 0.7 }]], T: [['N', 4.5, 3.4, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const x of [9.5, 13, 16.6, 20.2, 23.8]) kv(x - 0.25, x + 0.25, 0, 3.3, 0.1, 0.6, 0x6b3f30); },
});
