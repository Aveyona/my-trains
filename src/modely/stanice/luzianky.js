// Lužianky: krémová budova s červenými strechami: poschodová časť so štítom, dlhé nízke krídla a tmavý prístrešok po celej dĺžke.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const luzianky = blok({
  nazov: 'Lužianky', p: [180241526, 483515999], os: [-0.18226, -0.98325], podlazia: 2,
  obrys: [[48.6, 0.0], [48.5, 11.5], [0.0, 11.7], [-0.0, 0.0]],
st: { OM: 0xefe4c9, SOK: 0x8a7a6a, vs: 0.9, RAM: 0x5f4438, KR: 0xa04c3a, LEM: 0x57302a }, dl: 6.8,
  D: [[28, 41, 0, 11.6, 6.8, 's', { r: 3.6, w: 2.7, k: [[31, 5]] }], [0, 28, 0, 11.6, 4, 's', { r: 3.2, w: 2.9, k: [[18, 7]] }], [41, 48.5, 0, 11.6, 4, 's', { r: 3.2 }]],
  Q: [[32, 40.6, 'N', 7, 4, 6], [32, 40.6, 'S', 7, 4, 6], [3, 12, 'N', 4.2, 3.2, 5, { n: 1 }]], K: [[-0.6, 49, -4, -0.8, 3.3, 'p', { c: 0x57453e, k: 4 }]], T: [['N', 24, 3.2, -4, 5], ['N', 36.3, 4.7, -0.75, 4]],
});
