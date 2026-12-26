// Lok: žltá poschodová stanica s červenou strechou, štítom ku koľaji a dvoma vchodmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lok = blok({
  nazov: 'Lok', p: [184726703, 481854694], os: [-0.16789, 0.98581], podlazia: 2,
  obrys: [[9.9, 11.5], [0.4, 11.7], [-0.0, -0.0], [9.7, -0.0]],
st: { OM: 0xe2bd62, SOK: 0x8a7a60, vs: 0.5, RAM: 0x7a4a34, KR: 0x9c4a38, LEM: 0x57302a, DR: 0x6b302a, KM: 0x9a5444 }, dl: 3.8,
  D: [[0, 9.8, 0, 11.6, 6.9, 'q', { r: 3.2, n: 2, w: 2.3, ow: [0.9, 1.5], dv: 3 }]], T: [['N', 4.9, 4.05, 0, 1.6]],
});
