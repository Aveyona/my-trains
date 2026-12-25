// Ilava: krémová poschodová budova s dvoma štítmi, hnedočervenými nárožiami a prestrešením po celej dĺžke.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ilava = blok({
  nazov: 'Ilava', p: [182362412, 490017798], os: [0.70858, -0.70563], podlazia: 2,
  skryte: [[69.7, -8.9], [30.7, -9.7], [101.6, -36.8], [24.4, -38.2]],
  obrys: [[32.9, 0.0], [33.0, 11.0], [0.1, 11.1], [0.0, 0.0]],
st: { OM: 0xefdcae, SOK: 0x7a3f34, vs: 1, RAM: 0x7a4a3c, KR: 0x6b4a40, LEM: 0x4f2f28 }, dl: 6.4,
  D: [[4, 29, 0, 11, 7.2, 's', { r: 2.8, w: 2.7, k: [[13, 5], [20, 5]] }], [0, 4, 0, 11, 4, 'p'], [29, 33, 0, 11, 4, 'p']],
  Q: [[4.4, 12.4, 'N', 7.4, 3.2, 5], [20.6, 28.6, 'N', 7.4, 3.2, 5], [4.4, 12.4, 'S', 7.4, 3.2, 5], [20.6, 28.6, 'S', 7.4, 3.2, 5]], K: [[-1.4, 34.4, -4.6, 0, 3.5, 'k', { l: 0x8a7a4a, pod: 0x9a8468, st: 0x6b3f34, zs: -3.8, k: 4.4, h: 0.4 }]], T: [['N', 16.5, 4.9, 0, 3.4]],
  e: (S, { F }) => { for (const x of [4.4, 12.4, 20.6, 28.6]) for (const z of [-0.75, 11.75]) S.b.box(x, F + 4.2, z, 0.55, 6.6, 0.3, 0x9a4a3c); },
});
