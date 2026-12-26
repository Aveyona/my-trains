// Moldava nad Bodvou mesto: nový terminál: svetlosivá budova s modrým názvom a presklením, vedľa dlhý modrý prístrešok nad nástupišťom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const moldavam = blok({
  nazov: 'Moldava nad Bodvou mesto', p: [210031311, 486079589], os: [0.53816, -0.84284], podlazia: 1,
  skryte: [[171.1, -30.5]],
  obrys: [[0.0, 0.1], [0.0, 1.7], [0.1, 3.1], [0.1, 5.3], [0.1, 6.5], [39.5, 6.6], [82.1, 6.8], [82.1, 4.9], [82.1, 3.0], [82.0, 0.0], [75.1, 0.1]],
st: { OM: 0xc9ccca, SOK: 0x8f9290, vs: 0.4, RAM: 0xe0e2e0, LEM: 0xb0b4b4, DR: 0x57636b }, dl: -0.4, lampy: 0,
  D: [[102.4, 123.4, 9.5, 26.5, 5.6, 'p', { n: 1, sk: 'NZ', w: 2.8, ow: [1.6, 1.4], pe: 0.1, lh: 0.5 }]], K: [[0, 82, 0.6, 6.6, 4.1, 'k', { l: 0x3460a4, c: 0x9a9da0, pod: 0xd9d9d2, st: 0x9aa0a4, zs: 4, k: 9, h: 0.5, rs: 0.14 }], [100.4, 123.4, 7.3, 9.6, 3.7, 'k', { l: 0x3460a4, c: 0x9a9da0, pod: 0xd9d9d2, st: 0x9aa0a4, zs: 7.9, k: 6, h: 0.4 }]], T: [['N', 113, 4.9, 9.45, 9, 'MOLDAVA NAD BODVOU MESTO', { h: 0.9 }], ['Z', 18, 4.9, 102.35, 9, 'MOLDAVA NAD BODVOU MESTO', { h: 0.9 }]],
});
