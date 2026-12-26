// Rudina: biela zastávka s tmavohnedou sedlovou strechou, dreveným štítom a červeným zábradlím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rudina = blok({
  nazov: 'Rudina', p: [187580099, 492808915], os: [-0.55183, 0.83396], podlazia: 1,
  skryte: [[-3.5, -14.5], [33.9, -14.3]],
  obrys: [[22.6, 8.7], [0.0, 8.7], [-0.0, 0.0], [22.6, -0.0]],
st: { OM: 0xe9e8e4, SOK: 0xb0aca4, vs: 0.4, RAM: 0xe0dcd2, KR: 0x4f403a, LEM: 0x3a2a26, DR: 0x57392e }, dl: 1.8,
  D: [[0, 22.6, 0, 8.7, 4.2, 's', { r: 2, pe: 0.7, pr: 0.9, w: 3, ow: [1.2, 1.4], cs: 0x4a332b }]], T: [['Z', 3.4, 3.1, 0, 3], ['N', 11.3, 3.05, 0, 3]],
  e: (S, { F }) => { for (let x = -13; x < -1.2; x += 1.4) S.b.rod([x, F - 0.3, 0.3], [x, F + 1.05, 0.3], 0.04, 0xb03030, 6); for (const y of [0.2, 0.62, 1.05]) S.b.rod([-13, F + y, 0.3], [-1.4, F + y, 0.3], 0.035, 0xb03030, 6); },
});
