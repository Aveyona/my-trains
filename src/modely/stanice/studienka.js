// Bratislava-Železná studienka: červená drevená čakáreň a kamenný strážny dom so strmou strechou a vyrezávaným štítom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const studienka = blok({
  nazov: 'Bratislava-Železná studienka', p: [170726120, 481745310], os: [0.81573, 0.57844], podlazia: 2,
  obrys: [[10.1, 5.4], [0.0, 5.4], [0.1, 0.0], [10.1, 0.2]],
st: { OM: 0xa03c36, SOK: 0x8f7f68, vs: 0.9, RAM: 0xd9cdb8, KR: 0x57504a, LEM: 0x3f2f28, DR: 0x8a2f2c, KM: 0x9a5444 }, dl: 9.2,
  D: [[0, 10, 0.2, 5.4, 3.5, 's', { r: 1.5, w: 3, ow: [1.6, 1.6], dv: 3 }], [10, 18.4, -0.5, 6.3, 5.8, 'q', { r: 4, w: 2.8, c: 0xa08a6a, kr: 0x7a4a3c, cs: 0x6b4032, k: [[15.8, 4.6]], n: 2 }]], T: [['N', 5, 3.25, -0.45, 5, 'ŽELEZNÁ STUDIENKA', { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (let x = 0.4; x < 10; x += 0.4) S.b.box(x, F + 2.2, 0.17, 0.04, 2.6, 0.04, 0x7a2a28); for (const s of [-1, 1]) S.b.rod([14.2 + s * 4.4, F + 5.7, -0.95], [14.2, F + 9.8, -0.95], 0.11, 0x4a2c24, 5); S.b.box(14.2, F + 7.4, -0.95, 4.6, 0.18, 0.12, 0x4a2c24).box(14.2, F + 6.2, -0.95, 7.8, 0.2, 0.12, 0x4a2c24).box(14.2, F + 8.4, -0.95, 0.18, 2.4, 0.12, 0x4a2c24); for (let i = 0; i < 26; i++) S.b.box(10.6 + (i * 2.9) % 7.4, F + 1.2 + (i * 1.37) % 4.2, -0.51, 0.7, 0.3, 0.04, i % 2 ? 0x8a7658 : 0xb59f7c); },
});
