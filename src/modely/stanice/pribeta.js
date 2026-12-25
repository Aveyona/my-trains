// Pribeta: béžová poschodová budova s červenohnedou strechou, stredom s rovným priečelím a nízkou prístavbou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pribeta = blok({
  nazov: 'Pribeta', p: [183166920, 479381747], os: [-0.83228, -0.55436], podlazia: 2,
  obrys: [[24.3, 10.7], [24.3, 14.1], [13.2, 14.1], [13.2, 10.6], [-0.0, 10.6], [0.0, 0.5], [13.2, 0.5], [13.2, 0.0], [24.5, 0.0], [24.5, 0.5], [30.2, 0.5], [30.2, 10.7]],
st: { OM: 0xd9c8a8, SOK: 0x8f8672, vs: 0.9, RAM: 0x57443a, KR: 0x94503e, LEM: 0x8a3f34, KM: 0x9a5444 }, dl: 14,
  D: [[0, 24.4, 0.5, 10.6, 7.2, 'v', { r: 3, pe: 0.25, w: 2.8, k: [[5, 5], [21, 6]] }], [9, 17, 0, 14, 8.4, 'p', { w: 2.6, lem: 0xc9b694 }], [24.4, 30.2, 0.5, 10.7, 3.9, 'p', { ow: [1.1, 0.8] }]], T: [['N', 13, 4.5, 0, 5]],
});
