// Dohňany: biela nízka zastávka s tmavočerveným soklom, dverami a plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dohnany = blok({
  nazov: 'Dohňany', p: [182870934, 491456871], os: [0.49249, 0.87032], podlazia: 1,
  obrys: [[0.0, -0.0], [10.2, 0.0], [10.2, 3.7], [-0.0, 3.7]],
st: { OM: 0xe6e4de, SOK: 0x8a302c, vs: 0.6, RAM: 0x8a302c, KR: 0x57443a, LEM: 0x57443a, DR: 0x8a302c, KM: 0x9a5444 }, dl: 1.8, lampy: 0,
  D: [[0, 10.2, 0, 3.7, 3.1, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 2, ow: [0.9, 0.9] }]], T: [['N', 5.1, 2.8, 0, 1.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
