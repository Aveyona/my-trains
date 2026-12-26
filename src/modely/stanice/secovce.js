// Sečovce: biela stanica s hnedočervenou strechou: poschodová budova, podlubie so stĺpmi a krajné krídlo.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const secovce = blok({
  nazov: 'Sečovce', p: [216656749, 487043848], os: [0.01297, 0.99992], podlazia: 2,
  obrys: [[57.3, 0.0], [57.3, 8.9], [43.4, 8.9], [43.4, 11.5], [30.4, 11.5], [30.4, 12.4], [21.1, 12.5], [21.1, 11.4], [17.8, 11.4], [17.8, 12.9], [1.8, 12.9], [1.8, 4.8], [0.0, 4.8], [0.0, 2.0], [1.8, 2.0], [1.8, -0.0]],
st: { OM: 0xe4e3de, SOK: 0x8f8a82, vs: 0.6, RAM: 0x7a4a3a, KR: 0x7c4a3e, LEM: 0x57342a, DR: 0x57302a, KM: 0x8a4a3c }, dl: 5,
  D: [[1.8, 17.8, 0, 12.9, 7.2, 'v', { r: 3.2, pe: 0.7, n: 2, w: 3, ow: [1.2, 1.6], k: [[6, 6], [12, 6]] }], [17.7, 43.5, 2.8, 11.5, 4.1, 's', { r: 2.7, w: 3 }], [43.4, 57.3, 0, 8.9, 4.1, 's', { r: 2.4, w: 3 }]], K: [[17.8, 43.4, 0, 2.9, 3.2, 'p', { c: 0x7c4a3e, st: 0xd9d6cc, k: 3, dy: 0.8 }]], T: [['N', 9.8, 4.1, 0, 3], ['N', 50, 3.55, 0, 2.6]],
});
