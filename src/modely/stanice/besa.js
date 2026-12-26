// Beša: žltá poschodová stanica s červeným soklom, oranžovou strechou a názvami na dvoch stenách.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const besa = blok({
  nazov: 'Beša', p: [184020178, 481385167], os: [-0.47572, 0.87960], podlazia: 2,
  obrys: [[0.0, 12.8], [0.0, -0.0], [11.6, 0.0], [11.7, 12.8]],
st: { OM: 0xe2bd64, SOK: 0x9a4a3c, vs: 0.7, RAM: 0x6b3a30, KR: 0xa8573c, LEM: 0x57302a, DR: 0x57302a, KM: 0xc9c0b0 }, dl: 3.8,
  D: [[0, 11.6, 0, 12.8, 6.8, 'q', { r: 3, n: 2, w: 3, ow: [1, 1.5], k: [[3, 7]] }]], T: [['N', 5.8, 4.05, 0, 1.6], ['V', 7, 4.05, 11.6, 1.6]],
});
