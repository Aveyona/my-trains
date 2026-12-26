// Gemerská Poloma: svetlá prízemná stanica s hnedou strechou s polvalbou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const gpoloma = blok({
  nazov: 'Gemerská Poloma', p: [204776333, 487090637], os: [-0.96389, -0.26628], podlazia: 1,
  obrys: [[15.9, 0.0], [15.9, 2.1], [17.7, 2.1], [17.7, 7.5], [6.1, 7.5], [6.1, 9.3], [0.0, 9.3], [0.0, 0.0]],
st: { OM: 0xdeddd6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6e5a50, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 17.7, 0, 8.4, 3.9, 'v', { r: 3, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[11, 4]] }]], T: [['N', 12, 3.3, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
