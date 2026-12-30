// Bratislava-Rača: nízka budova s tmavým podkrovným poschodím a pásom okien, dlhým prestrešením a bielou halou na konci.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const raca = blok({
  nazov: 'Bratislava-Rača', p: [171610798, 482093569], os: [-0.60281, 0.79789], podlazia: 2,
  skryte: [[77.0, 4.3]],
  obrys: [[72.7, 11.5], [0.0, 11.5], [0.0, -0.0], [72.7, 0.0], [72.7, 8.6]],
st: { OM: 0xd6cdbd, SOK: 0x8a8478, RAM: 0xe3e3de, LEM: 0x8a8578, DR: 0x5a6a74 }, dl: 4.9,
  D: [[26, 72.7, 0, 11.5, 4.1, 'p', { w: 3, ow: [1.7, 1.7] }], [34, 66, 0.9, 10.6, 6.9, 'p', { c: 0x6b5a50, w: 3, pas: 1, lem: 0x57483f }], [0, 26, 0, 11.5, 4.1, 'p', { c: 0xecebe5, n: 1, w: 3.6, ow: [1.1, 1], dv: 0, lem: 0xd9d8d0 }]],
  K: [[27, 72, -2.8, 0, 3.4, 'k', { l: 0xc9c4b6, pod: 0x9a9488, st: 0x8a8578, zs: -2.2, k: 5 }]], T: [['V', 5.7, 3.6, 72.7, 6], ['N', 50, 3.6, -2.8, 6]],
});
