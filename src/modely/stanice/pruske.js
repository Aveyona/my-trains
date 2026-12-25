// Pruské: biely poschodový dom so štítom ku koľajam a svetlosivou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pruske = blok({
  nazov: 'Pruské', p: [182113133, 490211171], os: [-0.76724, 0.64136], podlazia: 2,
  obrys: [[9.4, -0.0], [9.6, 11.8], [0.0, 11.9], [0.0, 0.0]],
st: { OM: 0xe6e2d6, SOK: 0x9a9488, vs: 0.9, RAM: 0x57504a, KR: 0xa3a8aa, LEM: 0x6b332c, KM: 0x9a5444 }, dl: 4.6,
  D: [[0, 9.5, 0, 11.8, 7.2, 'q', { r: 3.2, w: 2.2, k: [[7, 8]] }]], T: [['N', 4.75, 7.75, 0, 3.4, undefined, { bg: '#e6e2d6', fg: '#57504a' }]], e: (S, { F }) => { S.okno('N', 0, 4.75, F + 8.8, 0.7, 0.8, { n: 1, p: 0 }); },
});
