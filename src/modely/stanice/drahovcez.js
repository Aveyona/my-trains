// Drahovce zastávka: žltá zastávka s vysokou stanovou strechou a radom okien pri modernizovanom nástupišti.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const drahovcez = blok({
  nazov: 'Drahovce zastávka', p: [177899012, 485254123], os: [0.20220, -0.97934], podlazia: 1,
  skryte: [[-12.6, -18.8], [-14.8, 14.7], [16.5, -17.9], [20.7, -1.1]],
  obrys: [[14.2, -0.0], [14.4, 10.5], [0.0, 10.7], [-0.0, 0.3], [0.0, 0.0], [0.6, 0.0]],
st: { OM: 0xe0b45c, SOK: 0xb0a080, vs: 0.3, RAM: 0x7a3430, KR: 0xb5a892, LEM: 0x7a7468, DR: 0x7a3430 }, dl: 1.6, lampy: 0,
  D: [[0, 14.3, 0.2, 10.6, 4.8, 'v', { r: 5.2, pe: 0.9, w: 3, ow: [1.5, 1.5] }]], T: [['N', 7.1, 3.35, 0.2, 4.4]],
});
