// Šalková: biela zastávka s červenou strechou, tehlovým soklom, štítom ku koľaji a stĺpovým podstienkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const salkova = blok({
  nazov: 'Šalková', p: [192176868, 487412646], os: [-0.99026, 0.13923], podlazia: 1,
  skryte: [[89.2, -260.7], [-283.1, -109.0]],
  obrys: [[2.2, 2.7], [0.0, 2.8], [0.0, 0.3], [10.2, 0.0], [10.4, 2.9], [19.9, 2.9], [20.0, 7.9], [10.3, 8.2], [10.3, 11.2], [2.3, 11.4]],
st: { OM: 0xe9e8e2, SOK: 0xa04a3a, vs: 0.7, RAM: 0x57342a, KR: 0xa03c32, LEM: 0x7a2c28, DR: 0x57342a, KM: 0x8a4a3c }, dl: 0.9, lampy: 0,
  D: [[2.2, 10.3, 0.9, 11.3, 3.9, 'q', { r: 3, w: 2.7, k: [[6.2, 8]] }], [10.2, 20, 3, 8.1, 3.6, 's', { r: 2.4, w: 2.9, ow: [1.4, 1.3], pr: 0.6 }]], K: [[10.3, 20, 0.9, 3.1, 3, 'p', { c: 0xa03c32, st: 0x6b3a30, k: 2.4, dy: 0.6 }]], T: [['N', 6.2, 4.0, 0.85, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); kv(20, 20.06, 4.3, 4.9, 4.9, 6.2, 0x3a3532); },
});
