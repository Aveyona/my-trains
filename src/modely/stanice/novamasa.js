// Nová Maša: poschodová krémová budova s červenou sedlovou strechou a bielym prízemím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const novamasa = blok({
  nazov: 'Nová Maša', p: [200517373, 488365164], os: [-0.99722, -0.07451], podlazia: 2,
  obrys: [[10.1, 11.5], [0.0, 11.5], [0.0, 0.0], [10.2, -0.0]],
st: { OM: 0xe0d2ae, SOK: 0xb0aa9c, vs: 0.5, RAM: 0x7a4a34, KR: 0x96403a, LEM: 0x6b2c28, DR: 0x57342a, KM: 0x8a4a3c }, dl: 4,
  D: [[0, 10.1, 0, 11.5, 6.6, 'q', { r: 3.4, n: 2, w: 3.2, ow: [1.1, 1.5], dolu: [3.3, 0xe6e3da], k: [[7.2, 6]] }]], T: [['N', 5, 3.45, -0.03, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const z of [-0.05, 11.5]) kv(0, 10.1, 3.25, 3.42, z, z + 0.05, 0xc9b890); for (const [z, s] of [[0, -1], [11.5, 1]]) S.b.rod([5.05, F + 8.4, z + s * 0.02], [5.05, F + 8.4, z + s * 0.08], 0.34, 0x57443a, 14); },
});
