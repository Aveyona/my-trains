// Gelnica mesto: historická zastávka z červených tehál a tmavočerveného dreva s hrazdením, krémovými oknami a verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const gelnicam = blok({
  nazov: 'Gelnica mesto', p: [209350950, 488507054], os: [-0.53970, 0.84186], podlazia: 1,
  obrys: [[4.5, 4.7], [0.2, 4.7], [0.0, 0.4], [11.6, 0.0], [11.6, 4.4]],
st: { OM: 0x9a4640, SOK: 0x8d877a, vs: 0.6, RAM: 0xe6d6a8, KR: 0x7a4a40, LEM: 0x57282a, DR: 0xd9c890, KM: 0x8a4a3c }, dl: 3, lampy: 0,
  D: [[0, 11.6, 0.2, 4.7, 3.6, 's', { r: 1.9, pr: 0.8, w: 2.9, cs: 0x7a2f2e, k: [[6, 3.4]] }]], K: [[0, 11.6, -1.9, 0.3, 3, 'p', { c: 0x7a4a40, st: 0x7a2f2e, k: 2.4, dy: 0.7 }]], T: [['N', 5.8, 2.85, -2, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 2.4, 3.75, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['V', 2.4, 3.75, 11.6, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const c = 0x5f2424; for (const z of [0.17, 4.73]) { for (const y of [2.95, 3.5]) S.b.box(5.8, F + y, z, 11.6, 0.13, 0.05, c); for (let i = 0; i <= 4; i++) S.b.box(i * 2.9, F + 2.05, z, 0.13, 2.9, 0.05, c); } for (const x of [-0.03, 11.63]) { for (const y of [2.95, 3.5]) S.b.box(x, F + y, 2.45, 0.05, 0.13, 4.5, c); for (const z of [0.25, 1.3, 3.6, 4.65]) S.b.box(x, F + 2.05, z, 0.05, 2.9, 0.13, c); } },
});
