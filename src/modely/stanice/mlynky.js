// Mlynky: prízemná sivá stanica s červenou valbovou strechou a tmavohnedým dreveným vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const mlynky = blok({
  nazov: 'Mlynky', p: [204073376, 488546248], os: [-0.98716, 0.15973], podlazia: 1,
  skryte: [[-10.2, 55.3]],
  obrys: [[0.0, 4.2], [5.3, 4.3], [5.5, 0.0], [18.9, 0.0], [19.1, 10.2], [16.4, 10.2], [16.5, 12.6], [5.4, 12.6], [5.3, 10.3], [-0.0, 10.3]],
st: { OM: 0xc9c4b8, SOK: 0x7d7a72, vs: 0.8, RAM: 0xefeae0, KR: 0x9a4034, LEM: 0x57261f, KM: 0x7a3a30 }, dl: 4.1,
  D: [[5.4, 19, 0, 10.3, 4.3, 'v', { r: 3, w: 3, k: [[10, 5], [13, 5]] }], [0, 5.4, 3, 10.3, 3.9, 's', { r: 1.8, c: 0x5f3a2e, w: 2.4 }], [5.5, 16.4, 10.3, 12.6, 3.6, 'p']], T: [['N', 12.2, 3.6, -0.62, 3.6, undefined, { bg: '#c9c4b8', fg: '#33302c' }]],
});
