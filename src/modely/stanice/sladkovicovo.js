// Sládkovičovo: biela poschodová budova s vyšším stredom so stupňovitým priečelím a červenou strechou po stranách.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sladkovicovo = blok({
  nazov: 'Sládkovičovo', p: [176298269, 481957224], os: [-0.97662, -0.21496], podlazia: 2,
  obrys: [[0.0, 1.2], [7.5, 1.2], [7.5, -0.0], [18.5, 0.0], [18.5, 1.1], [26.0, 1.0], [26.1, 12.7], [18.6, 12.7], [18.6, 13.7], [7.5, 13.9], [7.6, 12.7], [0.0, 12.8]],
st: { OM: 0xeceae4, SOK: 0x8a867c, vs: 0.9, RAM: 0x5a463c, KR: 0xa05440, LEM: 0x6b4034, KM: 0xe3e0d8 }, dl: 7.2,
  D: [[0, 26, 1.1, 12.7, 7, 's', { r: 2.6, w: 2.7, k: [[4, 6], [22, 6]] }], [7.5, 18.5, 0, 13.8, 8.6, 'p', { w: 2.7, lem: 0xd9d6cc, pe: 0.15 }]], T: [['N', 13, 4.5, 0, 5]],
  e: (S, { F }) => { for (const z of [0.25, 13.55]) S.b.box(13, F + 9.3, z, 7, 0.8, 0.5, 0xeceae4).box(13, F + 9.75, z, 7.3, 0.12, 0.7, 0xb5b0a4); for (const y of [3.9]) S.b.box(13, F + y, -0.04, 11.1, 0.2, 0.12, 0xc9c5ba); },
});
