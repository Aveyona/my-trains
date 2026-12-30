// Diviaky: sivobiela stanica s tmavým soklom: poschodový stred, dve prízemné krídla a dlhá veranda pod olivovohnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const diviaky = blok({
  nazov: 'Diviaky', p: [188507766, 488758442], os: [-0.16426, -0.98642], podlazia: 2,
  obrys: [[0.0, -0.0], [17.4, 0.0], [34.9, 0.0], [53.6, 0.0], [53.6, 11.2], [34.9, 11.3], [34.9, 11.9], [26.0, 11.7], [17.4, 11.6], [0.0, 11.3]],
st: { OM: 0xd6d4c4, SOK: 0x4f5a58, vs: 1.1, RAM: 0x57302c, KR: 0x5f6050, LEM: 0x3f4a3c, DR: 0x9a3a30, KM: 0xe3e0d4 }, dl: 4.3,
  D: [[17.4, 34.9, 1.8, 11.8, 8.7, 'v', { r: 1.3, w: 2.7 }], [0, 17.4, 1.8, 11.3, 3.8, 'v', { r: 2.4, h1: 0.2, w: 3 }], [34.9, 53.6, 1.8, 11.2, 5, 'v', { r: 1.7, h0: 0.2, w: 3 }]], K: [[4, 50, -0.4, 1.9, 3.2, 'p', { c: 0x5f6050, st: 0x57302c, k: 3.6, dy: 0.6 }]], T: [['N', 26, 6.1, 1.8, 5]],
  e: (S, { F }) => { S.b.box(16.6, F + 5.2, 6, 1.5, 10.4, 1.5, 0xe3e0d4).box(16.6, F + 10.5, 6, 1.8, 0.2, 1.8, 0xb5b2a6); },
});
