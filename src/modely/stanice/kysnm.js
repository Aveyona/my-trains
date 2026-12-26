// Kysucké Nové Mesto: dlhá poschodová budova s modrými plechovými pásmi, presklenou halou a vyšším blokom na kraji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kysnm = blok({
  nazov: 'Kysucké Nové Mesto', p: [187842412, 493057907], os: [0.57232, -0.82003], podlazia: 2,
  skryte: [[142.0, 13.4], [-150.5, 2.0], [-175.5, 15.4], [43.6, -44.6], [46.8, -22.8], [-0.2, -10.7], [10.2, -17.1], [33.2, -5.9]],
  obrys: [[52.0, 0.6], [52.0, 20.2], [32.3, 20.2], [32.3, 17.7], [6.1, 17.7], [6.1, 13.9], [0.0, 13.9], [0.0, 5.7], [6.1, 5.7], [6.1, 1.7], [19.8, 1.7], [19.8, 0.0], [26.3, 0.0], [26.3, 1.7], [43.9, 1.7], [43.9, 0.6]],
st: { OM: 0xdfe6df, SOK: 0x8d8f8c, vs: 0.6, RAM: 0xd9dcd8, LEM: 0x3e678f, DR: 0x4a5560 }, dl: 6,
  D: [[6.1, 43.9, 1.7, 17.7, 8.2, 'p', { sk: '', pas: 1, n: 2, w: 3, dv: 4, lh: 0.4 }], [43.9, 52, 0.6, 20.2, 8.2, 'p', { pas: 1, n: 2, w: 3, lh: 0.4 }], [19.8, 26.3, 0, 2, 4.6, 'p', { sk: 'N', w: 2.2 }], [32.3, 44, 17.6, 20.2, 8.2, 'p', { pas: 1, n: 2, w: 3, lh: 0.4 }], [0, 6.2, 5.7, 13.9, 12.4, 'p', { n: 3, w: 2.9 }]], T: [['N', 30, 9.2, 1.55, 12, undefined, { bg: '#dfe6df', fg: '#2a5580', h: 1.1 }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const M = 0x3e678f, M2 = 0x34597d; for (const [y0, y1, d] of [[3.7, 4.9, 1.1], [7.2, 8.9, 1.3]]) { kv(6.1, 43.9, y0, y1, 1.7 - d, 1.7, M); kv(43.9, 52 + d, y0, y1, 0.6 - d, 0.6, M); kv(52, 52 + d, y0, y1, 0.6, 20.2 + d, M); kv(32.3 - d, 52, y0, y1, 20.2, 20.2 + d, M); kv(6.1, 32.3 - d, y0, y1, 17.7, 17.7 + d, M); for (let x = 7; x < 51.5; x += 1.1) { const z = x < 43.9 ? 1.7 : 0.6; kv(x - 0.03, x + 0.03, y0, y1, z - d - 0.03, z - d, M2); const q = x > 32.3 - d ? 20.2 : 17.7; kv(x - 0.03, x + 0.03, y0, y1, q + d, q + d + 0.03, M2); } } },
});
