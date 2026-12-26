// Nižná: svetlá stanica so zelenými lemami plochých striech, vyššou halou a dlhým prístreškom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nizna = blok({
  nazov: 'Nižná', p: [195284128, 493100076], os: [0.88104, -0.47305], podlazia: 1,
  obrys: [[9.8, 1.1], [9.8, 0.0], [17.9, 0.0], [28.3, 0.0], [28.3, 0.7], [49.0, 0.7], [49.0, 14.5], [28.0, 14.5], [28.0, 16.5], [9.5, 16.5], [9.5, 14.9], [0.0, 14.9], [0.0, 1.1]],
st: { OM: 0xd9d9c8, SOK: 0x57645a, vs: 0.6, RAM: 0x57443a, LEM: 0x3f5a48, DR: 0x57342a, KM: 0xc9c9b8 }, dl: 5,
  D: [[0, 49, 1, 14.7, 4.4, 'p', { w: 3.1, ow: [1.8, 1.8], dv: 4, lh: 0.5 }], [9.6, 28.3, 0.4, 16.5, 7, 'p', { n: 2, w: 3, ow: [1.8, 1.4], lh: 0.5, k: [[26, 14]] }]], K: [[12, 49, -3, 0.5, 3.7, 'k', { l: 0x3f5a48, c: 0x7a867d, pod: 0xb5b0a0, st: 0x57504a, zs: -2.5, k: 4.6, h: 0.5 }]], T: [['N', 19, 5.0, 0.35, 3.4], ['Z', 8, 3.6, 0, 3.4]],
});
