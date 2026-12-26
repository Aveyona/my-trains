// Holiša: malá hrazdená čakáreň: biele tehlové výplne, tmavé drevené trámy a škridlová strecha.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const holisa = blok({
  nazov: 'Holiša', p: [197416300, 483042452], os: [0.97405, 0.22635], podlazia: 1,
  obrys: [[0.0, 4.3], [0.0, 0.0], [5.2, 0.0], [5.2, 4.3]],
st: { OM: 0xe9e4d8, SOK: 0xb5a690, vs: 0.2, RAM: 0x4a3328, KR: 0x7c5242, LEM: 0x57504a, DR: 0x57382a }, dl: 1.1, lampy: 0, mesto: 0,
  D: [[0, 5.2, 0, 4.3, 2.8, 'q', { r: 1.5, bez: 'NSZV', cs: 0x4a3024 }]], T: [['Z', 2.15, 2.6, -0.2, 2, undefined, { bg: '#5a2c24', fg: '#e6dcc8' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const T = 0x3f2b22, h = 2.75; for (const x of [0.1, 1.75, 3.45, 5.1]) for (const z of [-0.03, 4.33]) kv(x - 0.11, x + 0.11, 0, h, z - 0.04, z + 0.04, T); for (const z of [0.1, 1.45, 2.85, 4.2]) for (const x of [-0.03, 5.23]) kv(x - 0.04, x + 0.04, 0, h, z - 0.11, z + 0.11, T); for (const y of [0.75, 1.95, 2.62]) { for (const z of [-0.03, 4.33]) kv(0, 5.2, y - 0.08, y + 0.08, z - 0.035, z + 0.035, T); for (const x of [-0.03, 5.23]) kv(x - 0.035, x + 0.035, y - 0.08, y + 0.08, 0, 4.3, T); } for (const z of [-0.05, 4.35]) for (const [a, b] of [[0.2, 1.65], [5, 3.55]]) S.b.rod([a, F + 0.8, z], [b, F + 1.9, z], 0.07, T, 6); S.dvere('S', 4.3, 2.6, 1.1, 2.1, {}); S.okno('Z', 0, 2.15, F + 1.35, 0.8, 1, { n: 2 }); S.okno('N', 0, 2.6, F + 1.35, 0.9, 1, { n: 2 }); },
});
