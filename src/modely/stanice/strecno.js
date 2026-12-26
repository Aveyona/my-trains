// Nezbudská Lúčka-Strečno: červená tehlová stanica so žltými nárožiami a orámovaním, stredným štítom s modrým názvom a červenou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const strecno = blok({
  nazov: 'Nezbudská Lúčka-Strečno', p: [188694349, 491823063], os: [-0.36325, 0.93169], podlazia: 1,
  obrys: [[0.0, 10.2], [-0.0, 0.0], [5.4, 0.0], [18.2, -0.0], [25.0, 0.0], [25.1, 10.2]],
st: { OM: 0xc46a54, SOK: 0xa89a80, vs: 0.8, RAM: 0xe6e0d2, KR: 0x9c3e36, LEM: 0x57302a, DR: 0x6b3428, KM: 0x9a4a3a }, dl: 6,
  D: [[0, 25, 1.2, 10.2, 4.4, 's', { r: 3.1, pe: 0.9, w: 3, t: 1, ow: [1.2, 2], on: { sam: 0xd8a24e }, k: [[3, 6], [22, 6]] }]], Q: [[7.8, 17.2, 'N', 4.6, 3.5, 6, { n: 1, m: 1, c: 0x8a3026 }]], T: [['N', 12.5, 5.2, -0.02, 6.4, 'NEZBUDSKÁ LÚČKA - STREČNO', { h: 0.9 }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const C = 0xd8a24e; for (const [x, z, h] of [[0.3, 1.2, 4.4], [24.7, 1.2, 4.4], [8.1, 0.45, 4.6], [16.9, 0.45, 4.6]]) kv(x - 0.35, x + 0.35, 0, h, z - 0.08, z, C); for (const [x0, x1, z] of [[0, 7.8, 1.2], [17.2, 25, 1.2], [7.8, 17.2, 0.45]]) { kv(x0, x1, 0.75, 1, z - 0.06, z, C); kv(x0, x1, 4, 4.3, z - 0.07, z, C); } kv(9.9, 15.1, 0.8, 3.6, 0.36, 0.44, C); kv(10.8, 14.2, 0, 0.8, 0.3, 0.45, 0xa89a80); kv(10.2, 14.8, 1.35, 3.3, 0.32, 0.38, 0x3a474d); for (const x of [11.35, 12.5, 13.65]) kv(x - 0.05, x + 0.05, 1.35, 3.3, 0.28, 0.33, 0xe6e0d2); kv(10.2, 14.8, 2.55, 2.65, 0.28, 0.33, 0xe6e0d2); for (const z of [10.2]) { kv(0, 25, 0.75, 1, z, z + 0.06, C); kv(0, 25, 4, 4.3, z, z + 0.07, C); } },
});
