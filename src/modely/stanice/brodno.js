// Brodno: tmavočervený tehlový domček Košicko-bohumínskej železnice so štítom ku koľaji, sivou strechou a dreveným podstienkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const brodno = blok({
  nazov: 'Brodno', p: [187525363, 492665261], os: [-0.35281, -0.93569], podlazia: 1,
  obrys: [[14.1, 9.8], [5.8, 9.8], [5.8, 17.1], [-0.0, 17.1], [0.0, -0.0], [14.1, 0.0]],
st: { OM: 0xb05a52, SOK: 0x8f8a80, vs: 0.5, RAM: 0xe6e1d6, KR: 0xa09a90, LEM: 0x5a2c2a, DR: 0x57302a, KM: 0x8a4034 }, dl: 2.9,
  D: [[0, 5.8, 0, 17.1, 5.4, 'q', { r: 1.4, w: 2.6, t: 1, cs: 0x7e2c2a, k: [[2.9, 9]] }], [5.8, 14.1, 2.6, 9.8, 4.8, 's', { r: 3, w: 2.7, t: 1, k: [[10, 6]] }]], K: [[5.8, 14.1, 0.2, 2.7, 3.3, 'p', { c: 0xa09a90, st: 0x6b3a30, k: 2.7, dy: 0.7 }]], T: [['N', 2.9, 3.9, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { S.b.rod([2.9, F + 5.4, -0.03], [2.9, F + 5.4, -0.1], 0.36, 0xd8d2c4, 14); },
});
