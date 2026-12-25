// Stratená: tmavočervený drevený prístrešok s otvorenou čakárňou, plochou strechou a modrou tabuľou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const stratena = blok({
  nazov: 'Stratená', p: [203413346, 488696356], os: [-0.85770, -0.51415], podlazia: 1,
  obrys: [[0.0, 4.2], [0.0, -0.0], [9.0, 0.0], [9.0, 4.2]],
st: { OM: 0x6f3030, SOK: 0x57282a, vs: 0.1, RAM: 0x57282a, LEM: 0x57302a, DR: 0x8a3a34 }, dl: 4.6, lampy: 0,
  D: [[0, 9, 2.4, 4.2, 2.9, 'p', { bez: 'NSZV', dv: 0, pe: 0.5 }], [6.6, 9, 0, 2.5, 2.9, 'p', { bez: 'NSZV', dv: 0, pe: 0.5 }], [0, 0.3, 0, 2.5, 2.9, 'p', { bez: 'NSZV', dv: 0, pe: 0.5 }]], T: [['N', 4.6, 2.65, -0.42, 2.6, 'STRATENÁ']],
  e: (S, { F }) => { const b = S.b; b.box(3.45, F + 1.3, 2.36, 6.2, 2.5, 0.05, 0x2b2422).box(4.5, F + 3.02, 0.9, 10, 0.24, 2.9, 0x57302a).box(3.45, F + 2.65, 0, 6.3, 0.5, 0.14, 0x7a3634); for (const x of [2.4, 4.5]) b.box(x, F + 1.3, 0.05, 0.18, 2.6, 0.18, 0x7a3634); for (let i = 0; i < 14; i++) b.box(4.5, F + 0.25 + i * 0.19, 4.22, 9, 0.02, 0.02, 0x4a2020); S.dvere('N', 0, 7.8, 0.9, 2, { sklo: 0 }); },
});
