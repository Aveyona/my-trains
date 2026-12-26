// Tvrdošín: svetlá kamenná stanica s veľkou červenou strechou, vyšším štítom, červenými oknami a podlubím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const tvrdosin = blok({
  nazov: 'Tvrdošín', p: [195631122, 493372972], os: [-0.74401, 0.66817], podlazia: 1,
  obrys: [[45.0, 10.4], [34.4, 10.1], [10.6, 10.1], [0.0, 10.1], [0.0, -0.0], [10.2, 0.1], [30.1, 0.2], [45.1, 0.3]],
st: { OM: 0xdcd6c8, SOK: 0x8f8a80, vs: 1, RAM: 0x943a38, KR: 0x963a40, LEM: 0x7a2c2e, DR: 0x943a38, KM: 0xb5b0a4 }, dl: 4,
  D: [[0, 45, 0.2, 10.1, 4.5, 's', { r: 4.3, pe: 0.8, w: 3, ow: [1.4, 1.8], k: [[20, 6], [38, 7]] }]], Q: [[33, 43, 'N', 7, 2.3, 5, { n: 2, m: 3 }], [33, 43, 'S', 7, 2.3, 5, { n: 2, m: 3 }]], T: [['N', 38, 4.1, -0.55, 4, undefined, { bg: '#dcd6c8', fg: '#3a3430' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const x of [2, 6]) { kv(x, x + 3, 0.03, 3, 0.1, 0.2, 0x3a332e); kv(x - 0.5, x, 0, 3.4, -0.1, 0.2, 0x9a948a); kv(x + 3, x + 3.5, 0, 3.4, -0.1, 0.2, 0x9a948a); } },
});
