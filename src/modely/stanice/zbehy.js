// Zbehy: biela prízemná stanica s nízkou červenou strechou a radom dverí.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zbehy = blok({
  nazov: 'Zbehy', p: [180002767, 483825003], os: [0.67122, 0.74126], podlazia: 1,
  obrys: [[0.4, 0.0], [29.7, 0.0], [29.1, 9.5], [0.0, 9.0]],
st: { OM: 0xe6e3d9, SOK: 0x8a8278, vs: 0.5, RAM: 0x57443a, KR: 0x98383a, LEM: 0x6b2c2a, DR: 0x57443a, KM: 0x9a5444 }, dl: 2,
  D: [[0.2, 29.4, 0, 9.2, 3.8, 's', { r: 1.9, pr: 0.6, w: 3, ow: [1.2, 1.4], dv: 3 }]], T: [['N', 16, 3.2, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['S', 16, 3.2, 9.2, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
