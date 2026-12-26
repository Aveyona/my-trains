// Bohúňovo: malá biela zastávka s plochou strechou a červenými dverami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bohunovo = blok({
  nazov: 'Bohúňovo', p: [203801882, 485119206], os: [-0.08066, 0.99674], podlazia: 1,
  obrys: [[8.6, 4.7], [0.0, 4.7], [0.0, 0.0], [8.6, 0.0]],
st: { OM: 0xe9e6e0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0xb5c4cc, KR: 0x57443a, LEM: 0xd9d4ca, DR: 0x8a302c, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 8.6, 0, 12.4, 3.7, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 2 }]], T: [['N', 4.3, 3.35, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
