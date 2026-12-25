// Handlová: moderná stanica zo 70. rokov: ustúpené prízemie a vysunuté poschodie s pásom okien medzi širokými svetlými lemami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const handlova = blok({
  nazov: 'Handlová', p: [187543809, 487250520], os: [0.02130, -0.99977], podlazia: 2,
  obrys: [[51.9, 11.1], [51.5, 24.6], [49.0, 24.5], [29.9, 24.0], [25.2, 23.9], [25.2, 20.7], [23.7, 20.7], [0.8, 20.3], [0.0, 0.0], [48.6, -0.0], [52.3, 0.0]],
st: { OM: 0xc9b08a, SOK: 0x7a6a5e, RAM: 0x4a4644, LEM: 0xb5684f, DR: 0x4a3a34 }, dl: 1.6,
  D: [[2, 50, 2, 20.6, 3.9, 'p', { lem: 0xc9c0ae, ow: [2.2, 1.9], w: 3.2 }]], T: [['N', 20, 7.3, 0.18, 6], ['S', 24, 7.3, 21.62, 6]],
  e: (S, { F }) => { const { b } = S, x0 = 0, x1 = 38, z0 = 0.4, z1 = 21.4, m = (x0 + x1) / 2, n = (z0 + z1) / 2; b.box(m, F + 4.4, n, x1 - x0, 1, z1 - z0, 0xcfc6b4).box(m, F + 5.8, n, x1 - x0 - 0.7, 1.9, z1 - z0 - 0.7, 0x3f4a50).box(m, F + 7.3, n, x1 - x0 + 0.4, 1.2, z1 - z0 + 0.4, 0xb5684f).box(m, F + 7.93, n, x1 - x0, 0.06, z1 - z0, 0x6d6a64).box(45, F + 4.2, 10.6, 14.4, 0.8, 21, 0xb5684f); for (let x = x0 + 0.5; x <= x1; x += 1.6) for (const z of [z0 + 0.32, z1 - 0.32]) b.box(x, F + 5.8, z, 0.14, 1.9, 0.1, 0xe3e0d6); for (let x = x0 + 1; x < 51; x += 6) for (const z of [0.9, 20.9]) b.box(x, F + 1.9, z, 0.4, 4, 0.4, 0xb9b3a4); },
});
