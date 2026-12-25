// Púchov závody: dlhý tmavý otvorený prístrešok pri nástupišti.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pzavody = blok({
  nazov: 'Púchov závody', p: [183173854, 491073191], os: [-0.83188, -0.55495], podlazia: 1,
  obrys: [[0.0, 0.0], [62.9, 0.0], [62.9, 7.0], [0.1, 6.9]],
st: { OM: 0x4a3f38, SOK: 0x57504a, LEM: 0x3a322d }, dl: 0.1, lampy: 0, mesto: 0,
  D: [[0, 62.9, 6.5, 6.9, 3.5, 'p', { bez: 'NSZV', c: 0x4a3f38 }]], K: [[0, 62.9, 0.5, 6.7, 3.8, 'k', { l: 0x3a322d, c: 0x57504a, pod: 0x6b5f54, st: 0x57504a, zs: 1.4, k: 6.2, h: 0.4 }]], T: [['N', 31, 2.7, 6.5, 6]],
  e: (S, { F }) => { for (let x = 4; x < 62; x += 9) S.lavicka(x, 5.8, { w: 2.4 }); },
});
