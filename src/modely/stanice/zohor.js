// Zohor: žltá stanica s vysokou červenohnedou strechou, stredným štítom, nízkymi koncami a otvorenou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zohor = blok({
  nazov: 'Zohor', p: [169911245, 483260101], os: [-0.23068, 0.97303], podlazia: 2,
  skryte: [[7.3, 2.8]],
  obrys: [[11.5, 11.1], [11.6, 18.1], [20.0, 18.0], [20.0, 18.9], [32.7, 18.9], [32.7, 11.6], [32.7, 4.4], [32.6, 3.5], [10.0, 3.5], [10.0, 6.5], [4.3, 6.5], [4.3, 0.0], [-0.0, 0.0], [0.0, 11.1]],
st: { OM: 0xecdca6, SOK: 0x9a9080, vs: 0.8, RAM: 0xf0ede4, KR: 0x8a4438, LEM: 0x57302a, DR: 0x5a4038 }, dl: 6,
  D: [[11.5, 32.7, 3.5, 18.5, 6.2, 'v', { r: 5.4, w: 2.7, h0: 4, h1: 4 }], [0, 11.5, 0, 11.1, 3.9, 'v', { r: 3.6 }], [32.7, 47.4, 0, 11.6, 3.9, 'v', { r: 3.4 }]],
  Q: [[17.5, 26.5, 'N', 6.4, 5, 5], [17.5, 26.5, 'S', 6.4, 5, 5]], K: [[11.6, 32.6, -0.2, 3.5, 3.1, 'p', { c: 0x8a4438, st: 0x57392e, k: 3.6, dy: 0.7 }]], T: [['N', 22, 4.55, 2.75, 4]],
});
