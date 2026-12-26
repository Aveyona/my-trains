// Osuské: malá žltkastá zastávka s hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const osuske = blok({
  nazov: 'Osuské', p: [174489444, 486194919], os: [-0.71555, 0.69856], podlazia: 1,
  obrys: [[0.0, 6.7], [0.0, 0.0], [9.1, 0.0], [9.1, 6.7]],
st: { OM: 0xe2d3a4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7e5a4c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 9.1, 0, 6.7, 3.7, 's', { r: 2.2, w: 2.9, ow: [1.1, 1.5], k: [[5, 3.4]] }]], T: [['N', 4.5, 3.15, 0, 1.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
