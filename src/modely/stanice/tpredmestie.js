// Trenčín predmestie: okrový poschodový dom s hnedofialovými lemami, sivou plechovou strechou a nízkou prístavbou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const tpredmestie = blok({
  nazov: 'Trenčín predmestie', p: [180284037, 488876895], os: [0.23687, -0.97154], podlazia: 2,
  skryte: [[137.2, 12.5], [148.7, 11.9]],
  obrys: [[18.4, -0.0], [18.4, 11.2], [9.6, 11.2], [9.7, 7.9], [0.0, 7.7], [0.0, 0.3], [9.7, 0.1]],
st: { OM: 0xe0a040, SOK: 0x8a4f48, vs: 1, RAM: 0x5a3f34, KR: 0xa9aeb0, LEM: 0x57302a, KM: 0x8a8078 }, dl: 9.2,
  D: [[9.6, 18.4, 0, 11.2, 7, 'q', { r: 3, w: 2.7, k: [[12, 5], [16, 8]] }], [0, 9.6, 0.3, 7.7, 3.7, 'p', { lem: 0x7a4438, w: 2.8, ow: [1, 0.9] }]], T: [['N', 14, 4.35, 0, 5], ['Z', 5.5, 5, 9.6, 5]],
  e: (S, { F }) => { S.b.box(14, F + 3.85, -0.04, 8.9, 0.22, 0.14, 0x8a4f48); S.b.rod([14, F + 7.9, -0.02], [14, F + 7.9, -0.12], 0.4, 0x8a4f48, 14); for (const x of [9.6, 18.4]) for (const z of [0, 11.2]) for (let y = 1.0; y < 6.9; y += 0.7) S.b.box(x, F + y, z, 0.6, 0.42, 0.6, 0x8a4f48); },
});
