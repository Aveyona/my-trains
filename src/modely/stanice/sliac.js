// Sliač kúpele: žltá stanica s poschodím pod červenohnedou sedlovou strechou, dlhou červenou verandou a nízkym krídlom na konci.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sliac = blok({
  nazov: 'Sliač kúpele', p: [191497263, 486142278], os: [0.18104, -0.98348], podlazia: 2,
  obrys: [[0.0, 0.0], [28.8, 0.0], [28.8, 7.4], [0.0, 7.4]],
st: { OM: 0xe9cf8e, SOK: 0xb59a78, vs: 1, RAM: 0x6b4a3a, KR: 0x9a4c38, LEM: 0x4a2f28, DR: 0x57382c, KM: 0xc98a5a }, dl: 4.6,
  D: [[7.4, 28.8, 0.6, 7.4, 6.8, 's', { r: 2.2, w: 2.8, k: [[14, 3]] }], [0, 7.4, -2, 7.4, 3.8, 'p', { lem: 0xd9bf80, w: 2.8 }]], K: [[7.4, 28.8, -2, 0.7, 3.3, 'p', { c: 0x8a4a3a, st: 0xa03a34, k: 3 }]], T: [['Z', 1.6, 3, 0, 4], ['N', 18, 4.9, 0.6, 4]],
});
