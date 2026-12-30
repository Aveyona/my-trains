// Nové Mesto nad Váhom: okrová poschodová budova s hnedou strechou a verandou, vedľa nej moderný žltý blok a prestrešenie.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nmesto = blok({
  nazov: 'Nové Mesto nad Váhom', p: [178359258, 487517504], os: [-0.28889, 0.95736], podlazia: 2,
  skryte: [[59.7, -30.2], [77.5, -7.0]],
  obrys: [[27.4, 11.7], [27.3, 0.7], [27.3, 0.0], [10.4, 0.0], [0.2, 0.0], [-0.0, 11.8], [12.5, 11.8], [12.4, 13.6], [15.5, 13.6], [15.5, 12.7], [15.5, 11.8]],
st: { OM: 0xe0bd78, SOK: 0x8a6a50, vs: 1, RAM: 0x6b4638, KR: 0x6b4a3e }, dl: 5,
  D: [[0, 27.4, 0, 11.7, 9.3, 's', { r: 1.8, k: [[8, 5], [20, 7]] }], [27.4, 50.7, 0.4, 7.8, 4.2, 's', { r: 2.2 }], [50.7, 94.8, 0, 13.2, 11, 'p', { n: 2, c: 0xe6c556, w: 2.7, ow: [1.9, 1.7], lem: 0xcdb257 }], [-15.7, 0, 2.6, 11.8, 3, 's', { r: 2.6 }]],
  K: [[-1, 50.5, -4, 0, 3.4, 'p', { st: 0x7a4a3c }], [51, 95, -4, 0, 3.8, 'k', { l: 0xc9c2b2, st: 0xb9b3a4, zs: -3, k: 6.2, rs: 0.18, h: 0.5 }]], T: [['N', 13.7, 4.5, 0, 7], ['Z', 5.8, 7.4, 0, 5]],
});
