// Šaštín-Stráže: žltá stanica s ružovohnedými nárožiami, tmavou strechou, poschodovou časťou a otvorenou halou pod štítom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sastin = blok({
  nazov: 'Šaštín-Stráže', p: [171425834, 486340289], os: [-0.94638, -0.32305], podlazia: 1,
  skryte: [[176.5, -199.8]],
  obrys: [[37.3, 11.5], [0.0, 11.5], [0.0, 0.0], [37.3, 0.0]],
st: { OM: 0xe2b95c, SOK: 0xa86a58, vs: 0.6, RAM: 0x8a4a3c, KR: 0x3f3a3a, LEM: 0x6b3a30, DR: 0x57302a, KM: 0x8a4a3c }, dl: 3.4,
  D: [[0, 24.2, 0.7, 11.5, 4.4, 's', { r: 3.8, pe: 1, w: 3.2, ow: [1.4, 1.7], dv: 4 }], [24, 37.3, 0.5, 11.5, 7, 's', { r: 2.9, n: 2, w: 3, ow: [1.2, 1.6] }]], Q: [[27.5, 34.5, 'N', 7, 2.6, 5, { n: 2, m: 2 }], [2, 9.5, 'N', 4.2, 2.8, 5, { n: 1, m: 1 }]], T: [['N', 5.75, 4.4, -0.05, 3.4]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; const C = 0xb06a5a; rohy([[0.3, 0.7, 4.3, -1], [24.4, 0.5, 6.9, -1], [37, 0.5, 6.9, -1], [27.8, -0.25, 6.9, -1], [34.2, -0.25, 6.9, -1], [2.3, -0.05, 4.1, -1], [9.2, -0.05, 4.1, -1], [37, 11.5, 6.9, 1], [24.4, 11.5, 6.9, 1]], C); kv(3.2, 8.3, 0.02, 3, -0.12, -0.05, 0x3a302c); for (let x = -1.5; x < 23; x += 1.1) kv(x, x + 0.18, 0, 0.75, -3, -2.85, 0xe6e2d6); kv(-1.6, 23, 0.75, 0.9, -3.05, -2.8, 0xe6e2d6); },
});
