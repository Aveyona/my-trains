// Čoltovo: malá ružová prízemná výhybňa s plochou strechou a tmavočervenými dverami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const coltovo = blok({
  nazov: 'Čoltovo', p: [203705302, 484941401], os: [0.17143, -0.98520], podlazia: 1,
  obrys: [[6.6, 10.6], [0.0, 10.6], [0.0, 1.5], [5.9, 1.5], [5.9, 0.0], [12.2, -0.0], [12.2, 6.0], [6.6, 6.0]],
st: { OM: 0xd9a6a0, SOK: 0xb08a84, vs: 0.5, RAM: 0x4a3a34, LEM: 0x8a6a62, DR: 0x8a2a2c }, dl: 6.9,
  D: [[5.9, 12.2, 0, 6, 3.9, 'p', { w: 2 }], [0, 6.6, 1.5, 10.6, 3.6, 'p', { w: 2.6, dv: 0 }]], T: [['N', 9.05, 3.35, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
