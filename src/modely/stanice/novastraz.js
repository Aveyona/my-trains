// Nová Stráž: svetlomodrá zastávka s vysokým štítom, hnedou strechou a modrými názvami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const novastraz = blok({
  nazov: 'Nová Stráž', p: [180483825, 477643859], os: [0.97101, 0.23902], podlazia: 1,
  obrys: [[0.9, 11.1], [0.0, 11.1], [0.1, 2.2], [0.0, -0.0], [11.6, 0.0], [11.6, 11.1]],
st: { OM: 0xd9dee4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57302a, KR: 0x7a5a4c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 3.4, lampy: 0,
  D: [[0, 11.6, 0, 11.1, 4.2, 'q', { r: 3.8, w: 2.8, ow: [1, 1.6], k: [[8, 7]] }], [-6.7, 0.1, 2.4, 10, 3, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 0 }]], T: [['N', 5.8, 4, 0, 3], ['V', 5.5, 3.5, 11.6, 3]],
});
