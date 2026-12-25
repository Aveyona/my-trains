// Tornaľa: dlhá sivá prízemná stanica s nízkymi štítmi na oboch koncoch a zábradlím pri koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const tornala = blok({
  nazov: 'Tornaľa', p: [203308096, 484229129], os: [-0.27803, 0.96057], podlazia: 1,
  obrys: [[44.8, -0.0], [44.8, 8.7], [38.1, 8.7], [38.2, 7.7], [15.5, 7.6], [15.5, 8.6], [0.1, 8.1], [-0.0, 0.0]],
st: { OM: 0xbfb8ac, SOK: 0x8a857a, vs: 0.9, RAM: 0x6b5a4e, KR: 0x7a8286, LEM: 0x57362c, KM: 0x9a5c48 }, dl: 4,
  D: [[0, 44.8, 0.6, 7.7, 4.1, 's', { r: 2.4, w: 2.9, k: [[14, 4], [31, 5]] }]], Q: [[0.2, 9, 'N', 4.4, 2.8, 5, { n: 1, m: 3 }], [35.8, 44.6, 'N', 4.4, 2.8, 5, { n: 1, m: 3 }], [0.2, 9, 'S', 4.4, 2.8, 4, { n: 1, m: 3 }], [35.8, 44.6, 'S', 4.4, 2.8, 4, { n: 1, m: 3 }]], T: [['N', 22, 3.65, -0.05, 4], ['Z', 4, 4.4, 0, 3]],
  e: (S, { F }) => { S.zabradlie([[10, -3], [34, -3]], { c: 0x57504a }); },
});
