// Pstruša: biela prízemná stanica s tmavou strechou a presklenou čakárňou na konci.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pstrusa = blok({
  nazov: 'Pstruša', p: [193124640, 485533130], os: [0.94605, 0.32401], podlazia: 1,
  obrys: [[29.3, 12.2], [21.9, 12.4], [20.7, 10.3], [0.1, 11.2], [-0.0, 1.9], [20.8, 1.9], [21.0, 0.0], [28.6, 0.4]],
st: { OM: 0xe9e8e4, SOK: 0x8a867c, vs: 0.7, RAM: 0x6b5a4e, KR: 0x57493f, LEM: 0x3f332b, KM: 0x8a5a48 }, dl: 3,
  D: [[0, 21, 1.9, 11, 4, 's', { r: 3, w: 3.2, k: [[6, 6], [13, 7]] }], [20.8, 29, 0.2, 12.2, 4.1, 's', { r: 3.2, bez: 'N', k: [[25, 7]] }]], T: [['V', 6.2, 3.8, 29, 3.4], ['N', 25, 3.5, -0.42, 3.6]],
  e: (S, { F }) => { S.b.box(24.9, F + 1.95, 0.15, 7.4, 2.2, 0.12, 0x4a565a); for (let i = 0; i <= 10; i++) S.b.box(21.2 + i * 0.74, F + 1.95, 0.07, 0.08, 2.3, 0.08, 0xc9c4b8); for (const y of [0.9, 1.6, 2.3, 3.05]) S.b.box(24.9, F + y, 0.07, 7.5, 0.08, 0.08, 0xc9c4b8); },
});
