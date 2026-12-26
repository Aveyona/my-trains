// Kľušov: oranžová zastávka s tmavou strechou, dvoma štítmi a modrými oknami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const klusov = blok({
  nazov: 'Kľušov', p: [212506570, 492608773], os: [0.27918, -0.96024], podlazia: 1,
  obrys: [[6.2, 5.9], [6.1, 6.8], [0.0, 6.7], [0.1, 0.1], [6.0, -0.0], [6.3, 0.1], [6.2, 1.0], [12.3, 1.0], [12.3, 5.9]],
st: { OM: 0xe6b45c, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x3f6a8a, KR: 0x4f4a48, LEM: 0x57342a, DR: 0x3f6a8a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 6.2, 0, 6.7, 3.8, 'q', { r: 1.9, w: 2.8, ow: [1, 1.6] }], [6.1, 12.3, 1, 5.9, 3.6, 's', { r: 1.7, w: 2.9, ow: [1.1, 1.5] }]], T: [['N', 3.1, 3.55, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
