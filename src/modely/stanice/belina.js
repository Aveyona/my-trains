// Belina: malá biela zastávka s plochou strechou a dvoma otvorenými vchodmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const belina = blok({
  nazov: 'Belina', p: [198413062, 482417077], os: [0.20353, -0.97907], podlazia: 1,
  obrys: [[7.5, 0.0], [7.5, 5.1], [0.0, 5.1], [0.0, 0.0]],
st: { OM: 0xeceae4, SOK: 0xb0aa9e, vs: 0.3, RAM: 0x7a6a58, LEM: 0xa8a294, DR: 0x57443a }, dl: 4, lampy: 0,
  D: [[0, 7.5, 0, 5.1, 3.1, 'p', { bez: 'NSZV', dv: 0, pe: 0.15, lh: 0.25 }]], T: [['N', 5.3, 2.65, 0, 2]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const [a, b] of [[0.8, 2.6], [3.4, 5.2]]) kv(a, b, 0.02, 2.05, -0.04, 0, 0x33302d); },
});
