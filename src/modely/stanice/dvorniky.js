// Dvorníky-Zádiel: sivý prístrešok s otvorenou čakárňou, pultovou strechou a názvom na čele.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dvorniky = blok({
  nazov: 'Dvorníky-Zádiel', p: [208361410, 485983423], os: [-0.86739, -0.49763], podlazia: 1,
  obrys: [[13.9, 0.0], [13.9, 6.0], [-0.0, 6.0], [0.0, 0.0]],
st: { OM: 0x9aa3ae, SOK: 0x7d848c, vs: 0.1, LEM: 0x57595c, RAM: 0x57595c }, dl: 2, lampy: 0,
  D: [[0, 13.9, 1.6, 6, 2.9, 'p', { bez: 'NSZV', dv: 0 }], [0, 0.35, 0, 1.7, 2.9, 'p', { bez: 'NSZV', dv: 0 }], [13.55, 13.9, 0, 1.7, 2.9, 'p', { bez: 'NSZV', dv: 0 }]], T: [['N', 7, 3.2, -0.3, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { S.b.box(6.95, F + 1.35, 1.57, 13.1, 2.5, 0.04, 0x33373b).box(6.95, F + 3.05, 0.7, 14.5, 0.24, 2, 0x8d959e); for (const x of [3.6, 7, 10.4]) S.b.box(x, F + 1.5, 0.1, 0.14, 3, 0.14, 0x6b7178); },
});
