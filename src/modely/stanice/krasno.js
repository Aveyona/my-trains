// Krásno nad Kysucou: nízka odbavovacia hala s tmavohnedým krytým nástupišťom, za ňou poschodová budova s tehlovými pásmi a okrovým soklom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const krasno = blok({
  nazov: 'Krásno nad Kysucou', p: [188360221, 493785583], os: [-0.10463, -0.99451], podlazia: 2,
  obrys: [[40.6, 0.0], [40.5, 11.1], [33.1, 11.1], [33.0, 24.1], [11.1, 24.0], [11.1, 17.6], [0.6, 17.6], [0.6, 13.2], [11.7, 13.2], [11.7, 10.7], [11.7, 8.0], [0.0, 8.1], [-0.0, -0.0]],
st: { OM: 0xe9e8e4, SOK: 0xb08e5c, vs: 0.5, RAM: 0xd9d6cc, LEM: 0x4a2e2a, DR: 0x57403a, KM: 0x57443c }, dl: 3,
  D: [[0, 40.6, 2.8, 11, 4.4, 'p', { w: 3, ow: [1.8, 1.8], lh: 1.1, dv: 4 }], [11.1, 33.1, 8.1, 24.1, 7.4, 'p', { n: 2, w: 2.75, ow: [1.6, 1.9], lh: 1.5, dolu: [1.3, 0xb08e5c] }], [0.6, 11.2, 13.2, 17.6, 3.6, 'p', { w: 2.8, lh: 0.6 }]], K: [[0, 40.6, 0, 2.9, 4, 'k', { l: 0x4a2e2a, c: 0x57504a, pod: 0x6b4438, st: 0x5a3a32, zs: 0.4, k: 5, h: 0.9 }]], T: [['N', 20, 5.7, 2.6, 9, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const [a, c] of [[13.2, 17], [19.2, 25], [27, 31]]) for (const [y0, y1] of [[1.3, 1.62], [3.55, 4.9], [6.75, 7.3]]) kv(a, c, y0, y1, 24.1, 24.16, 0x74332e); for (const x of [13.2, 17, 19.2, 25, 27, 31]) kv(x - 0.35, x + 0.35, 1.3, 7.3, 24.1, 24.15, 0x74332e); },
});
