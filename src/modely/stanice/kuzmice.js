// Kuzmice: žltooranžová poschodová stanica so stupňovitým štítom a dlhým nízkym krídlom s plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kuzmice = blok({
  nazov: 'Kuzmice', p: [215792179, 485819457], os: [-0.07623, 0.99709], podlazia: 2,
  obrys: [[32.5, 12.2], [32.5, 13.3], [29.2, 13.3], [29.2, 12.2], [21.1, 12.1], [21.1, 12.9], [19.2, 12.9], [19.2, 12.1], [8.3, 12.1], [8.2, 5.8], [-0.0, 5.9], [0.2, 2.0], [22.7, 2.0], [22.7, 0.0], [29.3, -0.0], [29.2, 2.0], [37.8, 2.1], [38.1, 12.2]],
st: { OM: 0xe6b870, SOK: 0x8a7258, vs: 0.6, RAM: 0xeae0c8, KR: 0x5f5650, LEM: 0x4a3a34, DR: 0x57342a, KM: 0x9a5444 }, dl: 3.2,
  D: [[22.6, 38, 2, 12.2, 7.4, 's', { r: 4, n: 2, w: 3, ow: [1.2, 1.6], k: [[32, 8]] }], [8.2, 22.7, 2, 12.1, 3.9, 'p', { w: 2.9, ow: [1.4, 1.6], lh: 0.4 }], [0.1, 8.3, 2, 5.9, 3.7, 'p', { w: 2.8, ow: [1.4, 1.5] }]], Q: [[22.9, 29.3, 'N', 7.6, 2.9, 6, { n: 2, m: 2 }]], T: [['N', 26.1, 4.05, 1.2, 2.6], ['V', 7, 4.05, 38, 2.6]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const [a, b, h] of [[22.8, 24.2, 7.9], [28, 29.4, 7.9], [24.1, 25.1, 9.2], [27.1, 28.1, 9.2], [25, 27.2, 10.4]]) kv(a, b, 7, h, 0.9, 1.25, 0xe6b870); },
});
