// Malý Čepčín: zastávka s tehlovočerveným prízemím, vysokou bielou atikou a krytým podstienkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const mcepcin = blok({
  nazov: 'Malý Čepčín', p: [188435404, 489045989], os: [-0.14140, -0.98995], podlazia: 1,
  skryte: [[-100.1, -122.1], [-2.1, -105.4], [-33.6, -127.7]],
  obrys: [[0.0, 0.0], [10.8, 0.0], [10.8, 7.6], [-0.0, 7.6]],
st: { OM: 0x9a3a32, SOK: 0xe0ddd4, vs: 0.5, RAM: 0xe6e2d8, LEM: 0x3f3a36, DR: 0x57302a }, dl: 1.8,
  D: [[0, 10.8, 2.2, 7.6, 2.9, 'p', { w: 2.6 }], [7.6, 10.8, 0, 2.3, 2.9, 'p', { w: 2.2, dv: 0 }]], T: [['N', 7.6, 3.55, -0.1, 4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 3.8, 3.55, -0.1, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { S.b.box(5.4, F + 3.55, 3.8, 11, 1.35, 7.8, 0xeceae3).box(5.4, F + 4.26, 3.8, 11.2, 0.1, 8, 0x3f3a36); for (const x of [0.25, 3.9]) S.b.box(x, F + 1.45, 0.25, 0.42, 2.9, 0.42, 0x9a3a32); S.lavicka(2.4, 1.6, { w: 2 }); },
});
