// Lubeník: dlhá biela nízka stanica s plochou strechou a veľkým tmavým prístreškom na stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lubenik = blok({
  nazov: 'Lubeník', p: [201957478, 486527726], os: [-0.82783, -0.56098], podlazia: 1,
  skryte: [[-14.3, 0.4]],
  obrys: [[54.8, 1.3], [54.8, 14.4], [18.5, 14.4], [18.5, 15.8], [-0.0, 15.8], [0.0, 3.5], [18.1, 3.5], [18.1, 1.4], [21.3, 1.4], [21.3, 0.0], [24.7, 0.0], [24.7, 1.3]],
st: { OM: 0xe2e1dc, SOK: 0x8f8c86, vs: 0.4, RAM: 0x57504a, LEM: 0x6b6a68, DR: 0x57443a }, dl: 6,
  D: [[0, 18.5, 3.5, 15.8, 5.3, 'p', { sk: 'N', w: 3.1, lh: 0.5 }], [18.4, 54.8, 1.4, 14.4, 4, 'p', { w: 3, ow: [2, 1.6], dv: 5, lh: 0.4 }], [-29, -17.9, 3.5, 15.8, 11.5, 'p', { w: 3, ow: [1.8, 1.4] }]], K: [[-17.9, 18.1, -2.7, 3.6, 4.2, 'k', { l: 0x3f4244, c: 0x57595a, pod: 0x8a8a86, st: 0x57595a, zs: -1.6, k: 6, h: 0.7, rs: 0.16 }]], T: [['N', 9, 4.45, -2.75, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
