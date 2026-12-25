// Považská Teplá: biely poschodový dom s tmavým orámovaním a štítom ku koľajam, vedľa neho novšia sivá budova s plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pteplaz = blok({
  nazov: 'Považská Teplá', p: [184679746, 491397707], os: [0.33446, 0.94241], podlazia: 2,
  obrys: [[7.0, 12.4], [0.0, 12.4], [0.0, 0.1], [7.0, 0.0], [7.0, 0.7], [14.5, 0.9], [14.5, 11.8], [7.0, 11.7]],
st: { OM: 0xeceae2, SOK: 0x4a3f3a, vs: 0.9, RAM: 0x4a3a34, KR: 0x8a4438, LEM: 0x4a2c26 }, dl: 13.4,
  D: [[0, 7, 0.1, 12.4, 7.2, 'q', { r: 2.8, w: 2.4 }], [7, 14.5, 0.9, 11.8, 7.2, 's', { r: 2.8, w: 2.6, k: [[11, 7]] }], [-24, -6, 0.1, 13, 7.2, 'p', { c: 0xb9b6b0, ow: [1.7, 1.6], w: 2.9, lem: 0x9a9790 }], [-29.8, -24, 0.4, 13, 4.2, 'p', { c: 0xb9b6b0, lem: 0x9a9790 }]],
  T: [['N', -15, 4.2, 0.1, 6], ['N', 3.5, 4.3, 0.1, 4.6]], e: (S, { F }) => { for (const x of [0, 7, 14.5]) S.b.box(x, F + 3.9, x > 8 ? 0.9 : 0.1, 0.4, 6.4, 0.3, 0x4a3a34); S.b.box(3.5, F + 4.75, 0.08, 7, 0.2, 0.14, 0x4a3a34); },
});
