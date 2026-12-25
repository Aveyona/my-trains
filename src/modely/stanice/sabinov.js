// Sabinov: biela budova: poschodová časť so sedlovou strechou a štítom, dlhé nízke krídlo a veranda na stĺpikoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sabinov = blok({
  nazov: 'Sabinov', p: [210889552, 491032710], os: [-0.86766, -0.49716], podlazia: 2,
  skryte: [[257.2, 50.6], [-44.0, 181.6]],
  obrys: [[0.0, 11.6], [0.1, 0.0], [28.3, 0.0], [28.4, 0.4], [44.8, 0.3], [45.0, 11.6], [19.3, 11.9]],
st: { OM: 0xe9e5da, SOK: 0x6f6a60, vs: 1, RAM: 0x6b5a4e, KR: 0x7a4a3c }, dl: 4.3,
  D: [[0, 28.3, 0, 11.7, 7.2, 's', { r: 3, w: 2.8, k: [[8, 5], [19, 7]] }], [28.3, 45, 0.3, 11.6, 4.2, 's', { r: 2.9 }]],
  Q: [[8, 18, 'S', 7.4, 3.4]], K: [[-0.5, 45.4, -3.2, 0.2, 3.2, 'p', { c: 0x6a4a40, k: 3.8 }]], T: [['Z', 5.8, 7.4, 0, 3.6], ['N', 14, 4.5, 0, 3.6]],
});
