// Dolný Bar: žltkastá prízemná stanica so sivou strechou a štítom ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dbar = blok({
  nazov: 'Dolný Bar', p: [176933336, 479672825], os: [0.95174, 0.30690], podlazia: 1,
  obrys: [[8.6, -0.0], [8.6, 11.0], [0.1, 11.1], [-0.0, -0.0]],
st: { OM: 0xe2d2aa, SOK: 0x57443c, vs: 0.6, RAM: 0x57443a, KR: 0x74706a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 8.6, 0, 11, 4.4, 'q', { r: 2.8, w: 2.8, ow: [1, 1.6], k: [[5, 6]] }]], T: [['N', 4.3, 4.1, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
