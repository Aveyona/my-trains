// Bánov: krémová prízemná stanica so stredným štítom a názvom nad oknami, medzi vysokými stromami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const banov = blok({
  nazov: 'Bánov', p: [181675868, 480454654], os: [0.11370, -0.99351], podlazia: 1,
  obrys: [[14.7, 0.0], [14.7, 5.9], [0.0, 5.9], [0.0, 0.0]],
st: { OM: 0xe9dcb6, SOK: 0x8a7a6a, vs: 0.5, RAM: 0x4a3a34, KR: 0x7e5a4c, LEM: 0x57382c, DR: 0x57382c, KM: 0x9a5444 }, dl: 5,
  D: [[0, 14.7, 0.7, 5.9, 3.9, 's', { r: 2, w: 2.9, ow: [1.3, 1.5], k: [[3, 3.6]] }]], Q: [[4.8, 9.8, 'N', 4.1, 1.9, 4, { n: 1, m: 1 }]], T: [['N', 7.3, 3.85, -0.05, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
