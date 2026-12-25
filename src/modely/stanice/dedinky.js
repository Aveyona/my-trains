// Dedinky: biela moderná zastávka so stupňovitými plochými strechami, presklenou čakárňou v nároží a názvom na atike.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dedinky = blok({
  nazov: 'Dedinky', p: [203821314, 488555562], os: [-0.58356, -0.81207], podlazia: 1,
  obrys: [[5.4, 4.1], [0.0, 4.2], [0.1, 0.0], [17.0, 0.0], [16.9, 4.1], [16.7, 13.2], [5.5, 13.3]],
st: { OM: 0xe9e7de, SOK: 0xb5b1a4, vs: 0.3, RAM: 0x57605e, LEM: 0xd3cfc2, DR: 0x57504a }, dl: 3.7, lampy: 0,
  D: [[0, 7, 0.2, 4.2, 3.3, 'p', { sk: 'NZ', w: 1.6, pe: 0.8, lh: 0.4 }], [7, 17, 0.2, 4.2, 3.3, 'p', { w: 2.6, ow: [1.8, 1.4], pe: 0.8, lh: 0.4 }], [5.4, 16.9, 4.1, 13.3, 5.6, 'p', { n: 1, w: 2.8, lh: 0.5 }], [6.6, 15.8, 5.6, 12.2, 6.8, 'p', { bez: 'NSZV', dv: 0, n: 1 }]], T: [['N', 11.2, 4.9, 4.05, 4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { S.okno('N', 4.1, 8, F + 4.3, 2.6, 0.7, { n: 3, p: 0, par: 0 }); S.okno('N', 4.1, 14.6, F + 4.3, 2.6, 0.7, { n: 3, p: 0, par: 0 }); },
});
