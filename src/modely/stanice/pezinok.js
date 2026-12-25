// Pezinok: okrová poschodová budova s hnedou strechou, nízke zelené krídlo a modrý prístrešok.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pezinok = blok({
  nazov: 'Pezinok', p: [172706061, 482827624], os: [-0.83558, 0.54937], podlazia: 2,
  obrys: [[42.4, 0.1], [42.3, 5.9], [42.2, 11.7], [21.5, 11.7], [21.4, 12.7], [15.7, 12.7], [-0.0, 12.6], [0.1, -0.0], [16.1, 0.0], [21.5, 0.1], [29.9, 0.1]],
st: { OM: 0xe6b455, SOK: 0x7a7266, vs: 0.9, RAM: 0xf2eee0, KR: 0x7a4c3c, LEM: 0x5a3428, DR: 0x4a7a95 }, dl: 9.6,
  D: [[21.5, 42.4, 0.1, 11.7, 7.2, 's', { r: 2.7, k: [[27, 5], [37, 7]] }], [0, 21.5, 0, 12.6, 4.1, 'p', { c: 0xa9c2a0, ow: [1.8, 1.7] }], [42.4, 51, -3, 5.8, 3.8, 'p', { c: 0xa9c2a0 }]],
  K: [[0, 42.2, -4, 0, 3.4, 'k', { l: 0x4a86a5, pod: 0xd9dcd6, st: 0x4a86a5, zs: -3.4, k: 4.2 }]], T: [['N', 32, 4.5, 0.1, 4], ['V', 5.9, 7.3, 42.4, 4]],
});
