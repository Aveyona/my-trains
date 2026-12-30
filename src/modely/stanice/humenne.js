// Humenné: žltá poschodová budova s červenohnedou valbovou strechou a vikiermi, dlhé nízke krídlo a prestrešenie.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const humenne = blok({
  nazov: 'Humenné', p: [219013215, 489303043], os: [-0.90617, 0.42291], podlazia: 2,
  skryte: [[69.7, 80.1]],
  obrys: [[43.9, 18.8], [20.2, 19.1], [20.2, 13.6], [0.1, 13.8], [0.0, 7.0], [0.0, 2.0], [30.3, 2.0], [30.3, 0.3], [51.0, 0.0], [51.0, 1.8], [60.9, 1.7], [61.4, 6.7], [81.9, 6.9], [82.2, 18.6], [72.9, 18.6], [72.9, 20.2], [70.5, 20.2], [70.5, 18.7], [61.7, 18.7], [61.7, 20.9], [43.8, 21.1]],
st: { OM: 0xe9c676, SOK: 0x8a5a48, vs: 1, RAM: 0x6b4a38, KR: 0x9a4c3a, LEM: 0x5f3428 }, dl: 2.4,
  D: [[43.9, 61.4, 0.2, 20.9, 7.4, 'v', { r: 3.8 }], [61.4, 82, 6.8, 18.6, 8.9, 'v', { r: 3.7, h0: 0 }], [0, 43.9, 2, 13.7, 4.2, 'v', { r: 3, h1: 0 }], [20.2, 43.9, 13.7, 19, 6.4, 'p']],
  K: [[-1, 44, -1.7, 2, 3.3, 'p', { c: 0x7a4438, k: 4.4 }]], T: [['N', 52.6, 4.5, 0.2, 5], ['S', 52.6, 4.6, 20.9, 5]],
  e: (S, { F }) => { for (const x of [65, 69.5, 74]) for (const s of [-1, 1]) { const z = 12.7 + s * 4.4; S.b.box(x, F + 8.5, z, 1.5, 1, 1.8, 0xe3ddcc); S.okno(s < 0 ? 'N' : 'S', z + s * 0.9, x, F + 8.5, 1, 0.7, { par: 0, p: 0 }); S.b.box(x, F + 9.08, z, 1.9, 0.14, 2.2, 0x9a4c3a); } },
});
