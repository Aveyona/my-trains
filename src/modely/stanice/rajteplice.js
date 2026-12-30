// Rajecké Teplice: kúpeľná stanica: krémové prízemie, stredná hala s oblúkom, tmavé valbové strechy s pásom okienok a dlhý krytý perón.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rajteplice = blok({
  nazov: 'Rajecké Teplice', p: [186785188, 491292408], os: [0.84433, -0.53583], podlazia: 1,
  skryte: [[41.3, 6.4], [31.8, -51.9], [292.5, -13.4]],
  obrys: [[0.0, 0.2], [18.9, 0.2], [18.9, -0.0], [19.8, 0.0], [19.8, 0.3], [22.3, 0.3], [25.5, 0.3], [25.4, 0.0], [26.2, 0.0], [26.2, 3.4], [35.1, 3.4], [35.1, 4.6], [35.2, 12.5], [26.0, 12.5], [26.0, 15.6], [25.7, 15.6], [25.7, 15.1], [20.0, 15.1], [20.0, 15.4], [19.1, 15.4], [19.0, 12.9], [0.0, 12.9], [0.0, 2.7]],
st: { OM: 0xece7d6, SOK: 0x57504a, vs: 0.6, RAM: 0x57443a, KR: 0x564b45, LEM: 0x332824, DR: 0x4a302a }, dl: 4.4,
  D: [[0, 19, 0.2, 12.9, 5.9, 'v', { n: 1, r: 1.4, h1: 0.2, w: 2.6 }], [19, 26.2, 0, 15.5, 7.1, 'v', { r: 1.5, pe: 0.8, bez: 'NS', dv: 0 }], [26.2, 35.1, 3.4, 12.5, 6, 'v', { n: 1, r: 1.2, h0: 0.2, w: 2.8 }]], K: [[35.1, 60.3, 0.3, 12.5, 4, 'k', { l: 0x57352c, c: 0x57504a, pod: 0x6b4436, st: 0x57352c, zs: 1, k: 4.9, h: 0.7 }]], T: [['N', 22.6, 6.7, 0, 5]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const [z, s, d] of [[0, -1, 'N'], [15.5, 1, 'S']]) { S.dvere(d, z, 22.6, 2.6, 2.6, { sklo: 1 }); for (const x of [20.5, 24.7]) S.okno(d, z, x, F + 1.9, 1, 1.9, { n: 1 }); for (let i = 0; i < 9; i++) { const a = Math.PI * (i + 0.5) / 9; S.b.box(22.6 + Math.cos(a) * 2.9, F + 2.75 + Math.sin(a) * 0.95, z + s * 0.05, 1.1, 0.16, 0.12, 0x6b3a30, 0); } }
    for (const [a, c, z, u] of [[1.6, 17.2, 2.6, -1], [27.6, 33.6, 5.6, -1]]) { kv(a, c, 4.75, 5.55, z, z + 1.6, 0x3c322d); kv(a - 0.2, c + 0.2, 5.55, 5.68, z - 0.3, z + 1.9, 0x332824); for (let x = a + 0.7; x < c - 0.4; x += 1.25) kv(x - 0.42, x + 0.42, 4.88, 5.42, z - 0.05, z, 0xcfd6d8); } },
});
