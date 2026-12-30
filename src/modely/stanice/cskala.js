// Červená Skala: žltá poschodová stanica so štítom ku koľaji a tehlovočervenou krížovou strechou, vedľa nej nízky domček.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cskala = blok({
  nazov: 'Červená Skala', p: [201317710, 488231514], os: [-0.28032, -0.95991], podlazia: 2,
  obrys: [[0.0, 0.0], [14.9, 0.0], [14.9, 12.0], [4.9, 12.0], [4.9, 9.7], [-0.0, 9.7]],
st: { OM: 0xe6d29a, SOK: 0x7d6f60, vs: 0.7, RAM: 0x57443a, KR: 0xa8604a, LEM: 0x57382c, DR: 0x57392e, KM: 0xc9b088 }, dl: 4, dlx: [-15, 17],
  D: [[4.9, 14.9, 0, 12, 7.7, 'q', { r: 3.4, w: 2.7, k: [[12, 5]] }], [0, 5, 1, 9.7, 7, 's', { r: 3, w: 2.8 }], [-14.3, -3.4, 1.1, 7.4, 3.2, 'v', { r: 1.6, w: 3, n: 1, kr: 0xb0483a }]], T: [['N', 9.9, 3.75, 0, 4.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S) => { S.zabradlie([[3, -2.6], [15, -2.6]], { c: 0xe0ded6 }); },
});
