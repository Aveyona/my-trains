// Mníchova Lehota: biela prízemná stanica s červenou strechou, štítmi po stranách a tmavým dreveným zádverím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const mlehota = blok({
  nazov: 'Mníchova Lehota', p: [180877634, 488130198], os: [-0.55403, -0.83249], podlazia: 1,
  obrys: [[0.0, -0.0], [5.1, 0.0], [20.8, 0.0], [20.8, 5.9], [3.9, 5.9], [-0.0, 5.9]],
st: { OM: 0xe9e4d6, SOK: 0x8a8278, vs: 0.5, RAM: 0x57382c, KR: 0x98403a, LEM: 0x57302a, DR: 0x57302a, KM: 0xc9c0b0 }, dl: 4.6,
  D: [[0, 20.8, 0.3, 5.9, 3.7, 's', { r: 2.3, pr: 0.6, w: 2.8, ow: [1.2, 1.4], k: [[13, 3.5]] }]], K: [[1, 8, -1.4, 0.4, 3, 'p', { c: 0x98403a, st: 0x4a302a, k: 1.8, dy: 0.5 }]], T: [['N', 14, 3.15, 0.3, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const [a, b] of [[1.2, 3], [6, 7.8]]) kv(a, b, 0, 1.1, -1, -0.9, 0x4a302a); },
});
