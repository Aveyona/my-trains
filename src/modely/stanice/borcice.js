// Borčice: krémová zastávka so stanovou strechou a otvorenou čakárňou na betónových stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const borcice = blok({
  nazov: 'Borčice', p: [181338707, 489813433], os: [-0.82734, 0.56171], podlazia: 1,
  obrys: [[0.0, -0.0], [12.3, 0.3], [12.2, 8.4], [0.4, 8.4]],
st: { OM: 0xe0d6bc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7e5a4c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 3.4, lampy: 0,
  D: [[0, 12.3, 2.2, 8.4, 3.8, 'v', { r: 2.7, pe: 0.7, w: 2.9, ow: [1.1, 1.5] }]], K: [[0, 12.3, 0, 2.3, 3.2, 'p', { c: 0x7e5a4c, st: 0xcfc6ae, k: 3, dy: 0.4 }]], T: [['N', 6.1, 3, -0.05, 2]],
});
