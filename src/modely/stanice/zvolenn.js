// Zvolen nákladná stanica: žltá stanica: poschodová časť so štítom, dlhé nízke krídla s tehlovými strechami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zvolenn = blok({
  nazov: 'Zvolen nákladná stanica', p: [191448232, 485728706], os: [-0.99871, -0.05087], podlazia: 2,
  obrys: [[63.7, 0.0], [63.7, 11.4], [59.6, 11.4], [11.5, 11.4], [11.5, 16.7], [0.0, 16.7], [0.0, 5.4], [9.1, 5.4], [9.1, 2.4], [11.0, 2.4], [11.0, 0.0], [59.9, 0.0]],
st: { OM: 0xe9bc62, SOK: 0x8a5f4a, vs: 0.9, RAM: 0x6b4438, KR: 0x9a5a46, LEM: 0x57342a, KM: 0x9a5444 }, dl: 4.2,
  D: [[11.5, 24, 0, 11.4, 7.2, 'q', { r: 3.2, w: 2.8, k: [[20, 6]] }], [24, 59.6, 0, 11.4, 4.2, 's', { r: 3, w: 3, k: [[33, 5], [47, 7]] }], [0, 11.5, 5.4, 16.7, 4.2, 's', { r: 2.8 }], [59.6, 63.7, 0, 11.4, 3.9, 'p'], [63.7, 96.2, 0.4, 11.4, 5.4, 's', { r: 3, n: 1, w: 3.4 }]],
  Q: [[40, 50, 'N', 4.6, 3, 5, { n: 1, m: 3 }]], T: [['N', 17.7, 4.4, 0, 6, 'ZVOLEN NÁKLADNÁ ST.']],
});
