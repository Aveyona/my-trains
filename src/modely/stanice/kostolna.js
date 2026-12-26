// Kostolná-Záriečie: modernizovaná zastávka s dvoma dlhými krémovými prístreškami a stenou s grafitmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kostolna = blok({
  nazov: 'Kostolná-Záriečie', p: [179762380, 488783845], os: [0.58835, -0.80861], podlazia: 1,
  obrys: [[0.0, 4.1], [12.0, 4.1], [12.0, 2.2], [12.0, 0.0], [0.0, 0.0]],
st: { OM: 0xd6cfbf, SOK: 0xa8a294, vs: 0.3, RAM: 0x4a6a7a, LEM: 0xc9c4b2, DR: 0x4a6a7a }, dl: 1.6, lampy: 0, mesto: 0,
  D: [[0, 12, 3.7, 4.1, 2.9, 'p', { bez: 'NSZV', dv: 0, pe: 0 }], [-73.4, -13, 3.7, 4.1, 2.9, 'p', { bez: 'NSZV', dv: 0, pe: 0 }]], K: [[0, 12, 0.3, 4.2, 3.2, 'k', { l: 0x35706a, c: 0xc9c4b2, pod: 0xd6d0c0, st: 0x35706a, zs: 1.2, k: 4 }], [-73.4, -13, 0.3, 4.2, 3.2, 'k', { l: 0x35706a, c: 0xc9c4b2, pod: 0xd6d0c0, st: 0x35706a, zs: 1.2, k: 5 }]], T: [['N', 6, 2.6, 3.6, 4, 'KOSTOLNÁ - ZÁRIEČIE'], ['N', -43, 2.6, 3.6, 4, 'KOSTOLNÁ - ZÁRIEČIE']],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const g = (a, b, c1, c2) => { for (let x = a, i = 0; x < b - 0.5; x += 0.95, i++) { kv(x, x + 0.8, 0.5 + (i % 3) * 0.12, 2.3 - ((i + 1) % 3) * 0.14, 4.1, 4.13, c1); kv(x + 0.14, x + 0.66, 0.75 + (i % 3) * 0.12, 2.05 - ((i + 1) % 3) * 0.14, 4.13, 4.15, c2); } }; g(1, 6, 0xd98aa8, 0x4a4a52); g(7, 11, 0x5f8fb8, 0xe09a4a); g(-40, -29, 0xd884b4, 0x57444f); g(-27, -16, 0xe0c24a, 0x3f3f44); },
});
