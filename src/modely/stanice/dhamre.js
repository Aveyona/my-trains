// Dolné Hámre: dlhá biela prízemná stanica so sivými kamennými nárožiami a sivou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dhamre = blok({
  nazov: 'Dolné Hámre', p: [187190075, 484749567], os: [-0.99475, 0.10229], podlazia: 1,
  obrys: [[20.0, 6.8], [18.8, 6.8], [18.8, 9.1], [12.4, 9.1], [12.4, 11.9], [-0.0, 11.9], [0.0, 0.0], [20.0, 0.0], [20.0, 6.1]],
st: { OM: 0xeae9e4, SOK: 0x7a7a7c, vs: 0.6, RAM: 0x57443a, KR: 0x74706a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 20, 0, 9.1, 4.1, 's', { r: 2.6, w: 2.9, ow: [1.1, 1.5], k: [[6, 5], [12, 5]] }], [0, 12.4, 9, 11.9, 3, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 0 }]], T: [['N', 17, 3.45, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 3.9999999999999996, -1], [0.25, 9.1, 3.9999999999999996, 1], [19.75, 0, 3.9999999999999996, -1], [19.75, 9.1, 3.9999999999999996, 1]], 0x9a9ca0, 0.5); },
});
