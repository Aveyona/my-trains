// Madunice: modernizovaná zastávka s modrou oceľovou konštrukciou, tehlovými stenami a zábradlím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const madunice = blok({
  nazov: 'Madunice', p: [177642000, 484780736], os: [-0.08476, 0.99640], podlazia: 1,
  skryte: [[6.0, 2.7], [7.5, -19.7], [52.5, 2.7], [52.1, -14.1]],
  obrys: [[3.7, 0.0], [6.0, 0.2], [7.6, 0.3], [17.8, 0.3], [20.0, 0.3], [20.0, 2.7], [20.0, 4.1], [8.2, 4.1], [4.9, 32.4], [-0.0, 31.9]],
st: { OM: 0xa8503f, SOK: 0xb0aaa0, vs: 0.3, RAM: 0x3f5f94, LEM: 0x4a525c, DR: 0x3f5f94 }, dl: 1.2, lampy: 0, mesto: 0, dlx: [3, 21],
  D: [[17.4, 20, 1.4, 4.1, 2.7, 'p', { bez: 'NSZV', dv: 0, pe: 0.05, lh: 0.15 }]], K: [[3.7, 20.2, 0.4, 4.2, 3.1, 'k', { l: 0x4a525c, c: 0x7a7f84, pod: 0xb5b8ba, st: 0x3f5f94, zs: 1, k: 4, h: 0.4 }]], T: [['N', 10, 2.65, 0.6, 3]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (let x = 4; x < 17; x += 2.6) { kv(x, x + 2.45, 0.35, 2.4, 3.9, 3.98, 0x3a4f78); kv(x - 0.06, x + 0.04, 0, 3, 3.86, 4.02, 0x3f5f94); } kv(3.8, 17.4, 0, 0.35, 3.85, 4.05, 0xa8503f); },
});
