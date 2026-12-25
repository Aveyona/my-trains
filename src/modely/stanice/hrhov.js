// Hrhov: biela prízemná stanica s výrazne vysunutou bielou strechou, vedľa nej budova s plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hrhov = blok({
  nazov: 'Hrhov', p: [207689181, 486067098], os: [0.99480, 0.10184], podlazia: 1,
  obrys: [[36.5, 11.7], [0.0, 11.7], [0.0, 2.2], [12.3, 2.3], [12.3, 0.0], [36.6, 0.5]],
st: { OM: 0xdedbd2, SOK: 0x8f8a80, RAM: 0x57504a, LEM: 0xe6e4dd, DR: 0x57443a }, dl: 8,
  D: [[0, 36.5, 2.3, 11.7, 3.9, 'p', { pe: 0.2, lh: 0.9, w: 3.2, ow: [1.7, 1.4] }], [36.5, 44.7, 0.6, 14.7, 4.4, 'p', { lem: 0x57483c, w: 3.4 }]], K: [[11, 36.4, -1.6, 2.3, 3.9, 'k', { l: 0xe6e4dd, c: 0x8a867c, pod: 0xc9c5ba, st: 0x57504a, zs: -0.2, k: 8, h: 0.9 }]], T: [['V', 9, 3.4, 44.7, 3.4], ['N', 24, 4.35, -1.6, 4]],
});
