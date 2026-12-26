// Čab-Sila zastávka: ružovkastá zastávka so stanovou strechou a krytým rohom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cabsilaz = blok({
  nazov: 'Čab-Sila zastávka', p: [179857201, 484053555], os: [0.58135, 0.81365], podlazia: 1,
  obrys: [[7.1, 0.0], [7.0, 7.2], [0.0, 7.2], [0.1, -0.0]],
st: { OM: 0xdcbca8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6f625c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 2.8, lampy: 0,
  D: [[0, 7.1, 1.3, 7.2, 3.7, 'v', { r: 2.5, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[3.5, 4]] }]], K: [[0, 7.1, 0, 1.4, 3.1, 'p', { c: 0x6f625c, st: 0xdcbca8, k: 2.2, dy: 0.4 }]], T: [['N', 5.2, 3, -0.05, 2]],
});
