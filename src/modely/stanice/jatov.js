// Jatov: malý biely betónový prístrešok s dvoma otvormi a plochou tmavou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const jatov = blok({
  nazov: 'Jatov', p: [180067408, 481190396], os: [0.63699, 0.77087], podlazia: 1,
  obrys: [[6.4, 0.0], [0.0, -0.0], [0.0, 5.3], [6.4, 5.3]],
st: { OM: 0xe3e2dc, SOK: 0x4f4c46, vs: 0.4, RAM: 0x57504a, LEM: 0x4a3f38 }, dl: 4, mesto: 0, lampy: 0,
  D: [[0, 6.4, 2.6, 5.3, 2.7, 'p', { bez: 'NSZV', pe: 0.5, lh: 0.25 }]],
  e: (S, { F }) => { S.stena(0, 0.6, 0.6, 2.7, F + 2.7); S.stena(5.8, 6.4, 0.6, 2.7, F + 2.7); S.stena(2.9, 3.5, 0.6, 2.7, F + 2.7); S.b.box(3.2, F + 2.45, 0.75, 6.4, 0.5, 0.3, 0xe3e2dc); S.plocha(0, 6.4, 0.6, 2.7, F + 2.7, { pe: 0.5, h: 0.25, c: 0x4a3f38 }); S.b.box(1.7, F + 1.5, 2.57, 2.2, 2.3, 0.04, 0x8a867c).box(4.6, F + 1.5, 2.57, 2.2, 2.3, 0.04, 0x8a867c); S.tab('JATOV', 1.8, 0.4, -0.07, F + 2, 3, -Math.PI / 2, { bg: '#e3e2dc', fg: '#33302c' }); },
});
