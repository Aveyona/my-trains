// Ostratice: žltá prízemná stanica s tmavočervenými nárožiami, okrúhlymi okienkami v štítoch a sivou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ostratice = blok({
  nazov: 'Ostratice', p: [182722467, 486478282], os: [-0.47838, -0.87815], podlazia: 1,
  obrys: [[22.5, 0.0], [22.5, 6.5], [-0.0, 6.1], [0.1, 0.0]],
st: { OM: 0xece0ae, SOK: 0x6a3034, vs: 0.6, RAM: 0x57443a, KR: 0x6f6862, LEM: 0x6a3034, DR: 0x6a3034, KM: 0x9a5444 }, dl: 2.6, lampy: 0,
  D: [[0, 22.5, 0, 6.3, 4.2, 's', { r: 2.6, w: 2.9, ow: [1.1, 1.5], dv: 3, k: [[16, 3.2]] }]], T: [['N', 14, 3.5, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 4.1000000000000005, -1], [0.25, 6.3, 4.1000000000000005, 1], [22.25, 0, 4.1000000000000005, -1], [22.25, 6.3, 4.1000000000000005, 1]], 0x6a3034, 0.5); },
});
