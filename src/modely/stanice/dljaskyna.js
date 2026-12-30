// Dobšinská Ľadová Jaskyňa: oranžová prízemná stanica s hnedočervenou valbovou strechou, vikiermi a bielymi oknami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dljaskyna = blok({
  nazov: 'Dobšinská Ľadová Jaskyňa', p: [202963753, 488761401], os: [0.99646, 0.08412], podlazia: 1,
  obrys: [[19.1, 0.7], [19.1, 8.5], [10.8, 8.5], [10.8, 10.1], [0.0, 10.1], [0.0, 0.0], [8.3, 0.0], [8.3, 0.7]],
st: { OM: 0xe39a4c, SOK: 0xb58a68, vs: 0.8, RAM: 0xe9e6dc, KR: 0x8a4c40, LEM: 0x57302a, DR: 0x6b3f30, KM: 0x9a5444 }, dl: 5.8,
  D: [[0, 19.1, 0.7, 9.4, 4.2, 'v', { r: 4, w: 2.7, k: [[5, 5], [13, 6]] }]], Q: [[0.4, 8.1, 'N', 4.2, 2.6, 4, { n: 1, m: 3 }]], T: [['N', 13.6, 3.6, 0.05, 5.6, 'DOBŠINSKÁ ĽADOVÁ JASKYŇA']],
  e: (S, { F }) => { for (const x of [11.5, 15.5]) S.b.box(x, F + 5.5, 2.3, 1.5, 0.75, 1.5, 0x8a4c40).box(x, F + 5.5, 1.53, 0.9, 0.42, 0.04, 0x33383a); },
});
