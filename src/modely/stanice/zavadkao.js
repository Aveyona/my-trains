// Závadka nad Hronom obec: sivobéžová prízemná zastávka s hnedočervenou strechou a dvoma komínmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zavadkao = blok({
  nazov: 'Závadka nad Hronom obec', p: [199138436, 488481878], os: [-0.90570, 0.42391], podlazia: 1,
  obrys: [[13.2, 0.0], [13.2, 5.8], [0.0, 5.8], [0.0, 0.0]],
st: { OM: 0xc6bda8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5044, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 1.8, lampy: 0,
  D: [[0, 13.2, 0, 5.8, 4.1, 's', { r: 2.1, w: 2.9, ow: [1.1, 1.5], k: [[6, 3], [9, 3]] }]], T: [['N', 9, 3.5, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const u of [-0.03, 13.23]) S.b.rod([u, F + 5, 2.9], [u + (u < 0 ? -0.05 : 0.05), F + 5, 2.9], 0.4, 0x3a332e, 14); },
});
