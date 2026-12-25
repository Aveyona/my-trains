// Podbrezová: biela poschodová budova s červenými nárožiami, dvoma štítmi, červenou strechou a verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const podbrezova = blok({
  nazov: 'Podbrezová', p: [195232114, 488104110], os: [-0.87868, 0.47742], podlazia: 2,
  obrys: [[61.4, -0.0], [0.0, 0.0], [0.0, 14.2], [61.4, 14.2]],
st: { OM: 0xf0ecde, SOK: 0x9a4438, vs: 1.1, RAM: 0x8f3f34, KR: 0xa84c3c, LEM: 0x6b2f26, DR: 0x7a332a }, dl: 3.4,
  D: [[0, 14, 0, 14.2, 7.4, 'q', { r: 3.8, w: 2.8 }], [47.4, 61.4, 0, 14.2, 7.4, 'q', { r: 3.8, w: 2.8 }], [14, 47.4, 1, 13.2, 7, 's', { r: 2.8, w: 2.8, k: [[24, 6], [38, 8]] }]],
  K: [[13, 48.4, -2.4, 0.9, 3.2, 'p', { c: 0x8a4a3e, st: 0x8f3f34, k: 3.4 }]], T: [['N', 30.7, 4.4, 1, 5], ['Z', 7.1, 4.4, 0, 4.4]],
  e: (S, { F }) => { for (const x of [0, 14, 47.4, 61.4]) for (const z of [0, 14.2]) for (let y = 1.2; y < 7.2; y += 0.7) S.b.box(x, F + y, z, 0.6, 0.42, 0.6, 0x9a4438); for (const a of [7, 54.4]) for (const z of [-0.04, 14.24]) S.b.box(a, F + 4, z, 14, 0.2, 0.12, 0x9a4438); },
});
