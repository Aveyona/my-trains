// Nižná Slaná: bielosivá prízemná stanica s dvoma štítmi, sivým kamenným soklom a červenohnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nslana = blok({
  nazov: 'Nižná Slaná', p: [204184624, 487364000], os: [-0.21029, 0.97764], podlazia: 1,
  obrys: [[16.0, 10.3], [16.0, 8.1], [6.3, 8.1], [6.3, 10.1], [-0.0, 10.2], [0.0, 0.0], [6.1, 0.1], [6.2, 2.0], [16.0, 2.0], [16.0, 0.1], [22.2, 0.1], [22.1, 10.3]],
st: { OM: 0xe0ddd4, SOK: 0x7d7f80, vs: 1.2, RAM: 0x57443a, KR: 0x94503c, LEM: 0x4a2c24, KM: 0x7a4438, DR: 0x4a3028 }, dl: 1.5,
  D: [[0, 6.3, 0, 10.2, 4.4, 'q', { r: 3, w: 2.6 }], [16, 22.2, 0, 10.3, 6, 'q', { n: 1, r: 1.4, w: 2.6 }], [6.3, 16, 2, 8.1, 6, 's', { n: 1, r: 1.1, w: 2.4, k: [[9, 5], [14, 5]] }]], T: [['V', 5.1, 3.7, 22.2, 3.6], ['N', 11.1, 3.6, 1.35, 4]],
  e: (S, { F }) => { for (const x of [0, 6.3, 16, 22.2]) for (let y = 1.4; y < 4.3; y += 0.7) S.b.box(x, F + y, 0, 0.45, 0.42, 0.45, 0x8d8f90); },
});
