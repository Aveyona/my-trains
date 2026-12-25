// Turňa nad Bodvou: béžová prízemná hala s dlhým plochým prestrešením a bielou poschodovou budovou vedľa.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const turna_nb = blok({
  nazov: 'Turňa nad Bodvou', p: [208888785, 485978922], os: [-0.97240, 0.23331], podlazia: 2,
  obrys: [[35.6, 0.1], [35.5, 13.0], [0.0, 13.0], [0.4, 0.0]],
st: { OM: 0xc9bea4, SOK: 0x8a8070, RAM: 0x57504a, LEM: 0xb5a888, DR: 0x4a4038, KM: 0xc9c4b8 }, dl: 14,
  D: [[0.2, 35.5, 1.4, 13, 4.4, 'p', { ow: [2.2, 1.8], w: 3.4 }], [-22.2, 0.2, 0, 13, 7.2, 'p', { c: 0xecebe5, ow: [2, 1.5], w: 3.2, lem: 0xdedcd4, k: [[-8, 6]] }]], K: [[0.4, 35.5, -4, 1.4, 4, 'k', { l: 0xb5a888, c: 0x8a867c, pod: 0xa89c84, st: 0x9a9080, zs: -2.6, k: 5.6, h: 0.6, rs: 0.18 }]], T: [['N', 18, 4.3, -4, 8]],
});
