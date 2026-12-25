// Fiľakovo zastávka: žltá prízemná zastávka s červenohnedou valbovou strechou, oblúkovou verandou a dvoma ozdobnými štítmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const filakovoz = blok({
  nazov: 'Fiľakovo zastávka', p: [198274763, 482737305], os: [0.38682, 0.92215], podlazia: 1,
  obrys: [[0.0, -0.0], [29.1, 0.0], [29.0, 18.2], [20.6, 18.2], [20.6, 9.9], [-0.0, 9.9]],
st: { OM: 0xeccf84, SOK: 0x8a3f34, vs: 0.9, RAM: 0x5a3a30, KR: 0x8f5644, LEM: 0x57342a, DR: 0x57302a, KM: 0xc9b080 }, dl: 6.3,
  D: [[0, 29.1, 2.4, 9.9, 4, 'v', { r: 3, w: 2.8, k: [[18, 7]] }], [20.6, 29, 9.9, 18.2, 4, 'p'], [0, 5, 0, 2.5, 4, 'p', { w: 2.4 }], [24.1, 29.1, 0, 2.5, 4, 'p', { w: 2.4 }]], T: [['N', 2.5, 4.62, -0.32, 3], ['N', 26.6, 4.62, -0.32, 3]],
  e: (S, { F }) => { S.b.box(14.55, F + 3.75, 0.3, 19.1, 0.6, 0.5, 0xeccf84).box(14.55, F + 4.1, 1.2, 19.4, 0.2, 2.6, 0x8f5644); for (let i = 0; i <= 5; i++) { const x = 5.1 + i * 3.78; S.b.box(x, F + 1.75, 0.3, 0.4, 3.5, 0.4, i % 5 ? 0x8a3f34 : 0xeccf84); if (i < 5) { let p = null; for (let k = 0; k <= 8; k++) { const a = Math.PI * k / 8, q = [x + 1.89 + Math.cos(a) * 1.7, F + 2.55 + Math.sin(a) * 0.95, 0.3]; if (p) S.b.rod(p, q, 0.14, 0xeccf84, 5); p = q; } } } for (const x of [2.5, 26.6]) S.b.box(x, F + 4.65, 0, 4, 1.1, 0.5, 0xeccf84).box(x, F + 5.26, 0, 4.3, 0.14, 0.7, 0x8f5644); },
});
