// Vranov nad Topľou predmestie: biela prízemná stanica s červenohnedou valbovou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vranovp = blok({
  nazov: 'Vranov nad Topľou predmestie', p: [216732712, 488801338], os: [-0.22212, 0.97502], podlazia: 1,
  obrys: [[13.3, 0.0], [13.2, 1.2], [23.0, 1.2], [22.8, 12.4], [0.2, 12.4], [-0.0, 1.2], [8.7, 1.0], [8.9, 0.0]],
st: { OM: 0xe9e8e4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x8a5e50, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 22.9, 1.2, 12.4, 4.8, 'v', { r: 3.4, pe: 0.7, w: 2.9, ow: [1.1, 1.5], dv: 3, k: [[11, 6]] }], [8.8, 13.3, 0, 1.3, 3.2, 'p', { w: 2.9, ow: [1.4, 1.3] }]], T: [['N', 17, 3.4, 1.2, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
