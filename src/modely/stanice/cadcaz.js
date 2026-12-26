// Čadca zastávka: funkcionalistická budova z ružovej omietky: poschodový blok, nízka čakáreň a dlhý prístrešok pri koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cadcaz = blok({
  nazov: 'Čadca zastávka', p: [187792404, 494390120], os: [0.96386, -0.26642], podlazia: 2,
  obrys: [[0.0, 0.0], [24.4, 0.0], [24.4, 3.3], [26.3, 3.3], [26.3, 6.5], [24.5, 6.5], [24.5, 10.9], [18.4, 10.9], [18.4, 12.7], [0.0, 12.7]],
st: { OM: 0xd2a08a, SOK: 0xb09a70, vs: 0.6, RAM: 0xe6e2d8, LEM: 0x57504a, DR: 0x57443a }, dl: 2.4,
  D: [[11.6, 24.4, 3.2, 10.9, 6.9, 'p', { n: 2, w: 2.5, ow: [1.4, 1.1], dv: 3 }], [0, 11.7, 3.2, 12.7, 3.7, 'p', { w: 2.8 }], [15.6, 18.4, 6, 9, 8.6, 'p', { bez: 'NSZV', dv: 0 }], [24.3, 26.3, 3.3, 6.5, 2.8, 'p', { bez: 'NS', dv: 0 }]], K: [[0, 24.4, 0.1, 3.3, 3.3, 'k', { l: 0xc9b8a4, c: 0x8a857d, pod: 0xd9cbb8, st: 0x57504a, zs: 0.4, k: 4 }]], T: [['N', 18, 6.2, 3.2, 5, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
