// Melčice: žltá prízemná stanica s veľkou hnedou sedlovou strechou a verandou po celej dĺžke.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const melcice = blok({
  nazov: 'Melčice', p: [179190624, 488368685], os: [-0.71899, 0.69502], podlazia: 1,
  obrys: [[17.5, 12.8], [17.5, 0.0], [-0.0, 0.0], [0.0, 12.8]],
st: { OM: 0xe3cc94, SOK: 0x8a7f6c, vs: 0.8, RAM: 0xe9e4d4, KR: 0x6f5a4c, LEM: 0x4f3f36, DR: 0xc9a040, KM: 0x9a5444 }, dl: 11,
  D: [[0, 17.5, 0, 12.8, 4, 's', { r: 4, w: 2.9, k: [[4, 5], [8.8, 6.6], [14, 5]] }]], K: [[-0.4, 17.9, -2.7, 0, 3.2, 'p', { c: 0x7a746c, st: 0x57443a, k: 3 }]], T: [['N', 8.8, 3, -2.7, 3.4], ['Z', 6.4, 4.6, 0, 3.4]],
});
