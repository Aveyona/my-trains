// Kremnické Bane: žltá poschodová stanica so sedlovou strechou, radom okien a dvoma komínmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kremnickeb = blok({
  nazov: 'Kremnické Bane', p: [189025423, 487429563], os: [0.16384, 0.98649], podlazia: 2,
  obrys: [[0.0, -0.0], [20.6, 0.1], [20.6, 11.6], [0.1, 11.6]],
st: { OM: 0xdfc65e, SOK: 0x7a7468, vs: 0.7, RAM: 0xeeeae0, KR: 0x9a5e48, LEM: 0x57382c, DR: 0x57302a, KM: 0x7a4438 }, dl: 3.4,
  D: [[0, 20.6, 0, 11.6, 8.3, 's', { r: 3.4, pr: 0.6, n: 2, w: 3.3, ow: [1.1, 1.8], dv: 3, k: [[7, 6], [13, 6]] }]], T: [['N', 10.3, 4.05, 0, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 5.8, 8.7, 0, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['V', 5.8, 8.7, 20.6, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
