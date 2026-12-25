// Mokrance: krémová prízemná zastávka so sivohnedou strechou, štítom ku koľajam a krytým vchodom na stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const mokrance = blok({
  nazov: 'Mokrance', p: [210219588, 485910069], os: [-0.98452, -0.17529], podlazia: 1,
  obrys: [[0.0, 0.0], [8.9, 0.0], [9.0, 1.8], [14.4, 1.7], [14.4, 6.7], [9.0, 6.8], [9.0, 10.7], [0.0, 10.8]],
st: { OM: 0xe9dcc0, SOK: 0xb5a894, vs: 0.8, RAM: 0x57504f, KR: 0x7a6e64, LEM: 0x57362c, KM: 0xa05c48 }, dl: 7.4,
  D: [[0, 9, 0, 10.7, 4.1, 'q', { r: 3, w: 2.6, k: [[6, 4], [6, 6]] }], [9, 14.4, 3.6, 6.8, 3.8, 'p', { w: 2.6 }]], K: [[9, 14.4, 1.7, 3.7, 3.5, 'k', { l: 0xe9dcc0, c: 0x7a6e64, pod: 0xd9ccb0, st: 0xe9dcc0, zs: 2, k: 2.4, rs: 0.18, h: 0.4 }]], T: [['N', 4.5, 4.6, 0, 3.6], ['V', 5.2, 3.35, 14.4, 2.8, undefined, { bg: '#e9dcc0', fg: '#2f2c28' }]],
});
