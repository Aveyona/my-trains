// Dolné Naštice: malá biela stanica s tmavočervenými nárožiami, okrúhlym okienkom v štíte a dvoma komínmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nastice = blok({
  nazov: 'Dolné Naštice', p: [182489517, 486903558], os: [-0.54132, -0.84082], podlazia: 1,
  obrys: [[-0.0, 0.0], [12.4, 0.0], [12.5, 6.0], [0.1, 6.0]],
st: { OM: 0xeceae5, SOK: 0x4f3632, vs: 0.6, RAM: 0x57302a, KR: 0x57504e, LEM: 0x3f2c28, DR: 0x57302a, KM: 0x9a4440 }, dl: 5,
  D: [[0, 12.4, 0, 6, 4, 's', { r: 2.5, w: 3, ow: [1, 1.6], k: [[4, 3], [8, 3]] }]], T: [['N', 6.2, 3.45, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.3, 0, 3.9, -1], [0.3, 6, 3.9, 1], [12.1, 0, 3.9, -1], [12.1, 6, 3.9, 1]], 0x5a2c2c, 0.6); for (const [x, s] of [[0, -1], [12.4, 1]]) S.b.rod([x + s * 0.02, F + 4.7, 3], [x + s * 0.1, F + 4.7, 3], 0.36, 0x5a2c2c, 14); },
});
