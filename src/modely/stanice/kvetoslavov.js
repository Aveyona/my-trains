// Kvetoslavov: biela poschodová stanica so štítom ku koľaji, oranžovou strechou a hnedočerveným soklom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kvetoslavov = blok({
  nazov: 'Kvetoslavov', p: [173592547, 480555576], os: [0.85435, 0.51969], podlazia: 2,
  obrys: [[13.8, 0.0], [13.8, 11.2], [5.2, 11.2], [5.2, 8.5], [-0.0, 8.5], [0.0, 0.0]],
st: { OM: 0xe6e5e0, SOK: 0x7a3f36, vs: 0.9, RAM: 0x8a6a58, KR: 0xa8583c, LEM: 0x57382c, DR: 0x57302a, KM: 0xe0dcd2 }, dl: 5,
  D: [[5.2, 13.8, 0, 11.2, 6.9, 'q', { r: 3.3, n: 2, w: 2.7, ow: [1.1, 1.5] }], [0, 5.3, 0.2, 8.5, 6.7, 's', { r: 2.7, n: 2, w: 2.6, ow: [1.1, 1.5], k: [[2, 6]] }]], T: [['N', 9, 4.05, 0, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
