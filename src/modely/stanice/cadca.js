// Čadca: hala v tvare písmena A so strechou siahajúcou takmer po zem a presklenými štítmi, vedľa nej nízka budova a modré prestrešenie.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cadca = blok({
  nazov: 'Čadca', p: [187868142, 494448608], os: [0.67524, 0.73760], podlazia: 2,
  skryte: [[-107.4, 84.9]],
  obrys: [[84.0, 20.3], [35.5, 20.3], [35.5, 22.1], [24.5, 22.1], [0.0, 22.1], [0.1, 0.0], [25.0, 0.0], [34.9, 0.0], [34.9, 1.7], [84.1, 1.7]],
st: { OM: 0xd9d4c4, SOK: 0x8f897d, RAM: 0x4a6f95, KR: 0x8f887c, LEM: 0x5a5248, DR: 0x3f6f9a }, dl: 8.6,
  D: [[1.5, 34, 0.6, 21.5, 1, 'p', { bez: 'NSZV' }], [35.5, 84.1, 1.7, 20.3, 4.4, 'p', { ow: [2, 1.9], w: 3.4 }]],
  K: [[36, 84, -5.4, 1.7, 3.9, 'k', { l: 0x3f6f9a, st: 0x3f6f9a, zs: -3.4, k: 6 }]], T: [['N', 17.7, 4.3, 0.75, 7], ['S', 17.7, 4.3, 21.35, 7]],
  e: (S, { F }) => { const c = 17.7, w = 17.7, y0 = F + 1, h = 16; S.sedlo(1, 0.9, 21.2, 0, 35.4, y0, y0 + h, { pe: 0.4, pr: 1.4, st: 0x46606c, hr: 0.4 }); for (const [z, s] of [[0.86, -1], [21.24, 1]]) { for (let x = -16; x <= 16; x += 1.6) { const H = h * (1 - Math.abs(x) / w); S.b.box(c + x, y0 + H / 2, z + s * 0.05, 0.12, H, 0.12, 0xd9dcda); } for (let y = 1.6; y < h - 1; y += 1.6) S.b.box(c, y0 + y, z + s * 0.05, 2 * w * (1 - y / h), 0.1, 0.1, 0xd9dcda); for (const x of [-3, 0, 3]) S.dvere(s < 0 ? 'N' : 'S', z + s * 0.12, c + x, 2.4, 2.7, { sklo: 1 }); } for (let i = 0; i < 6; i++) for (const s of [-1, 1]) S.b.box(c + s * 17.6, F + 0.5, 1.5 + i * 3.8, 1, 1.6, 0.5, 0xb9b3a4); },
});
