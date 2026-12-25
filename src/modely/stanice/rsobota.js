// Rimavská Sobota: svetlá trojpodlažná budova s vysokou valbovou strechou a nižšie poschodové krídlo s prístreškom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rsobota = blok({
  nazov: 'Rimavská Sobota', p: [200283124, 483851922], os: [0.67116, 0.74131], podlazia: 3,
  skryte: [[155.3, 58.2], [155.9, 84.6]],
  obrys: [[0.0, 5.0], [11.7, 5.0], [11.8, 0.0], [43.0, 0.0], [52.4, 0.0], [52.3, 10.1], [43.0, 10.1], [40.8, 10.1], [40.8, 17.4], [32.9, 17.4], [32.8, 22.4], [20.5, 22.4], [20.5, 20.1], [9.2, 20.1], [9.2, 17.6], [0.0, 17.6]],
st: { OM: 0xddd5c2, SOK: 0x7d7668, vs: 1.1, RAM: 0x5f4a3e, KR: 0x7f4a3c, LEM: 0x4f342a }, dl: 1.3,
  D: [[11.8, 28, 0, 20, 10.4, 'v', { r: 5, w: 2.8 }], [28, 52.3, 0, 10.1, 7, 's', { r: 3.2, w: 2.8, k: [[40, 6]] }], [28, 40.8, 10.1, 17.4, 4.2, 'p'], [0, 11.8, 5, 17.6, 4.2, 'v', { r: 2.8 }]],
  Q: [[35, 42, 'S', 7.2, 2.4, 4]], T: [['N', 20, 4.4, 0, 6], ['N', 40, 4.4, 0, 5]],
});
