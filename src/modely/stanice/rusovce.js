// Rusovce: žltá poschodová stanica s oranžovou strechou a nižším krídlom so štítom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rusovce = blok({
  nazov: 'Rusovce', p: [171512744, 480465861], os: [-0.72005, -0.69392], podlazia: 2,
  obrys: [[50.5, 0.0], [50.5, 12.3], [20.4, 12.3], [20.5, 9.3], [0.0, 9.3], [-0.0, 0.0]],
st: { OM: 0xe6d592, SOK: 0xa89c84, vs: 0.5, RAM: 0xeeece4, KR: 0xa8583c, LEM: 0x6b3a30, DR: 0x57382c, KM: 0x9a5444 }, dl: 3.6,
  D: [[20.4, 50.5, 0, 12.3, 7, 'v', { r: 2.9, n: 2, w: 3, ow: [1.4, 1.6], k: [[30, 6], [42, 6]] }], [0, 20.4, 0, 9.3, 4, 's', { r: 2.7, w: 3.3, ow: [1.4, 1.5] }]], K: [[38, 46, -2.6, 0.1, 3.3, 'k', { c: 0x8a867d, pod: 0xc9c4b2, st: 0x7a7a74, zs: -2.1, k: 4 }]], T: [['N', 32, 3.95, 0, 3.6], ['Z', 4.6, 3.7, 0, 3]],
});
