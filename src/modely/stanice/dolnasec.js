// Dolná Seč: krémová zastávka s červeným lemom štítu a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dolnasec = blok({
  nazov: 'Dolná Seč', p: [185690241, 481730665], os: [-0.65407, 0.75643], podlazia: 1,
  obrys: [[7.8, 8.6], [0.1, 8.7], [-0.0, 2.8], [0.6, 2.9], [0.7, -0.0], [6.9, -0.0], [7.0, 2.7], [7.7, 2.7]],
st: { OM: 0xe6dcc2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x74564c, LEM: 0x8a302c, DR: 0x7a302c, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0.6, 7, 0, 8.7, 4, 'q', { r: 2.2, w: 2.8, ow: [1, 1.6] }]], T: [['N', 3.8, 3.65, 0, 1.6]],
});
