// Seňa: biela prízemná stanica s hnedou strechou, štítom ku koľaji a nižším krídlom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sena = blok({
  nazov: 'Seňa', p: [212826700, 485599008], os: [-0.25466, 0.96703], podlazia: 1,
  obrys: [[0.0, 10.2], [0.0, -0.0], [11.2, 0.0], [11.2, 4.5], [5.1, 4.5], [5.1, 10.2]],
st: { OM: 0xe9e8e2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x5f4e48, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 5.2, 0, 10.2, 2.9, 'q', { r: 2.2, w: 2.8, ow: [1, 1.6], k: [[2.6, 5]] }], [5.1, 11.2, 0, 4.5, 3.6, 's', { r: 1.8, w: 2.9, ow: [1.1, 1.5] }]], T: [['N', 2.6, 2.3, 0, 1.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
