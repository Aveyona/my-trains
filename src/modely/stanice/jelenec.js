// Jelenec: béžová poschodová stanica s oranžovou valbovou strechou, hnedými pásmi a nižším krídlom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const jelenec = blok({
  nazov: 'Jelenec', p: [182375487, 483740738], os: [-0.99406, 0.10880], podlazia: 2,
  obrys: [[0.0, 9.5], [0.0, 0.0], [16.1, 0.0], [16.1, 11.3], [6.8, 11.2], [6.8, 9.4]],
st: { OM: 0xe0c9a0, SOK: 0x7a4a3c, vs: 0.8, RAM: 0xeae4d6, KR: 0xa8503a, LEM: 0x6b3a30, DR: 0x8a3430, KM: 0xc9b8a0 }, dl: 5,
  D: [[6.8, 16.1, 0, 11.3, 7.2, 'v', { r: 2.7, pe: 0.8, n: 2, w: 3, ow: [1.5, 1.6], k: [[10, 6], [13, 6]] }], [0, 6.9, 0.5, 9.5, 3.9, 'v', { r: 2.4, h1: 0.1, pe: 0.8, w: 2.9, ow: [1.5, 1.6] }]], T: [['N', 11.45, 5.0, -0.03, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const z of [-0.06, 11.3]) kv(6.8, 16.1, 3.7, 3.95, z, z + 0.06, 0x9a4a3c); },
});
