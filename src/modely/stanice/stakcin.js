// Stakčín: biela stanica so sivou plechovou strechou, štítmi po stranách a krytou halou s tmavým prístreškom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const stakcin = blok({
  nazov: 'Stakčín', p: [222176254, 489957464], os: [0.69220, -0.72170], podlazia: 1,
  obrys: [[0.1, -0.0], [49.0, -0.0], [49.0, 1.7], [49.9, 1.7], [49.9, 3.3], [49.0, 3.3], [49.0, 14.7], [22.6, 14.7], [22.6, 11.3], [0.0, 11.2]],
st: { OM: 0xe2e3dc, SOK: 0x7a8078, vs: 0.5, RAM: 0xeeeee8, KR: 0x8f979c, LEM: 0x57636b, DR: 0x7a4438, KM: 0x9a4a3a }, dl: 2.8,
  D: [[0, 22.6, 0, 11.2, 4.4, 's', { r: 3.5, pr: 0.7, w: 2.9, ow: [1.3, 1.6], k: [[11, 7]] }], [22.6, 49, 0, 14.7, 4.3, 'p', { sk: 'N', w: 3, lh: 0.5 }]], K: [[22.7, 49, -2.4, 0.1, 3.5, 'k', { l: 0x33363a, c: 0x7a7f84, pod: 0xb5b0a4, st: 0x57636b, zs: -1.9, k: 5, h: 0.6 }]], T: [['N', 27, 3.8, -2.45, 3.6, undefined, { bg: '#33363a', fg: '#ffffff', h: 0.7 }]],
});
