// Rožňava predmestie: starý murovaný sklad s veľkou tmavou strechou a oblúkovými oknami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const roznavap = blok({
  nazov: 'Rožňava predmestie', p: [205219021, 486507313], os: [-0.15150, -0.98846], podlazia: 1,
  skryte: [[-62.2, 72.5]],
  obrys: [[-0.0, 12.3], [0.3, -0.0], [30.2, 0.2], [30.0, 12.3]],
st: { OM: 0xc9c2b4, SOK: 0x9a7a68, vs: 1.1, RAM: 0x4a4038, KR: 0x4f4842, LEM: 0x3f332b, DR: 0x5a4a3c }, dl: 1.6, lampy: 0,
  D: [[0.2, 30.1, 0.3, 12.2, 5.6, 's', { r: 3.4, pe: 1.4, pr: 0.9, n: 1, w: 4.2, ow: [1.3, 1.7], dv: 3 }]], T: [['Z', 6.2, 6.4, 0.2, 5]],
  e: (S, { F }) => { for (const [x, z, w] of [[4, 0.28, 2], [13, 0.28, 1.4], [25, 0.28, 2.2]]) S.b.box(x, F + 1.5, z, w, 0.7, 0.03, 0x9a5a48); },
});
