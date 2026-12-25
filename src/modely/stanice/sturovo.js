// Štúrovo: ružová poschodová budova s červenou strechou, vedľa nej nízky ružový pavilón s rovným štítom a okrúhlymi oknami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sturovo = blok({
  nazov: 'Štúrovo', p: [186791644, 477997259], os: [0.87022, -0.49267], podlazia: 2,
  obrys: [[-0.0, 0.0], [9.7, 0.0], [9.8, 1.0], [50.4, 1.0], [50.5, 14.4], [17.0, 14.7], [17.0, 17.5], [0.1, 17.9]],
st: { OM: 0xe3b0aa, SOK: 0x8a7a72, vs: 0.9, RAM: 0xefeae4, KR: 0xa8553f, LEM: 0x57392e, DR: 0x4a3a34 }, dl: 5.8,
  D: [[0, 50.5, 1, 14.6, 7, 'v', { r: 3.6, w: 2.9 }], [0, 17, 14.6, 17.8, 4, 'p'], [68.7, 97.5, -1.5, 14.2, 5.6, 'p', { n: 1, w: 3.2, ow: [1.7, 1.8], lem: 0xcf9a94 }], [50.5, 68.7, 1, 13, 4, 's', { r: 2.6 }]],
  Q: [[2, 12, 'N', 7.2, 3.2]], K: [[0, 90, -4.4, -1.6, 3.8, 'k', { l: 0x4a4440, pod: 0x8a7f70, st: 0x5a5650, zs: -3.4, k: 6, h: 0.5 }]], T: [['N', 60, 4.5, -4.4, 4], ['V', 6.4, 4.7, 97.5, 4]],
  e: (S, { F }) => { S.b.box(83, F + 6.3, -1.4, 12, 1.2, 0.4, 0xe3b0aa); for (const z of [3.6, 9.2]) S.b.rod([97.5, F + 4.6, z], [97.62, F + 4.6, z], 0.55, 0x33383a, 16); },
});
