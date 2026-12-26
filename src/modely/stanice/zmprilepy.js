// Zlaté Moravce-Prílepy: dlhá béžová prízemná stanica s hnedou strechou v poliach.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zmprilepy = blok({
  nazov: 'Zlaté Moravce-Prílepy', p: [184237709, 483626059], os: [0.22430, 0.97452], podlazia: 1,
  obrys: [[0.0, 5.1], [0.2, -0.0], [18.8, 0.0], [18.7, 8.5], [0.0, 8.5]],
st: { OM: 0xdccba0, SOK: 0x8a7c66, vs: 0.6, RAM: 0x57443a, KR: 0x7e6254, LEM: 0x57382c, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 18.8, 0, 8.5, 4, 's', { r: 2.6, pr: 0.5, w: 3.1, ow: [1.2, 1.5], k: [[9, 4.3]] }], [-20.7, 0.1, 0, 5.1, 3.4, 's', { r: 1.4, w: 3.2, ow: [1.1, 1.3], k: [[-11, 2.5]] }]], T: [['N', 14, 3.4, 0, 3.4], ['V', 4.25, 4.2, 18.8, 3.4]],
});
