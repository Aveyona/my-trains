// Palárikovo: žltá poschodová budova s modrými pruhmi, modrý oblúkový vchod so sklenou stenou a nízky dom so štítom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const palarikovo = blok({
  nazov: 'Palárikovo', p: [180820065, 480603156], os: [-0.65551, -0.75519], podlazia: 2,
  obrys: [[0.0, 0.7], [6.6, 0.7], [6.6, 0.0], [17.8, 0.0], [17.8, 0.7], [23.8, 0.7], [23.8, 10.8], [17.6, 10.8], [17.6, 14.3], [6.2, 14.3], [6.2, 13.8], [6.3, 10.7], [-0.0, 10.7]],
st: { OM: 0xecd588, SOK: 0x4a7ab0, vs: 1, RAM: 0x4a7ab0, KR: 0x6b5a4e, LEM: 0x3f6fa8, DR: 0x3f6fa8 }, dl: 11.2,
  D: [[0, 23.8, 0.7, 10.8, 7.2, 'q', { r: 3.4, w: 2.8 }], [6.2, 17.7, 10.8, 14.3, 4, 'p'], [-14, 0, 1, 12.7, 4, 'p'], [-10.6, -3.1, -7.2, 1, 3.4, 'o', { r: 3, kr: 0x2f5fa8, sk: 'N', w: 2.4, c: 0x3f6fa8 }], [-28, -20.4, -5.2, 12.7, 4.2, 'q', { r: 2.6 }]],
  K: [[0.2, 23.6, -1.8, 0.7, 3.3, 'p', { c: 0x3f6fa8, st: 0x3f6fa8 }]], T: [['N', -6.85, 3.7, -7.62, 5]],
  e: (S, { F }) => { for (const x of [0.4, 23.4]) S.b.box(x, F + 4, 0.66, 0.6, 6, 0.1, 0x5f9ad0); for (const r of [3.2, 1.9]) { let p = null; for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12, q = [-6.85 + Math.cos(a) * r, F + 3.5 + Math.sin(a) * r * 0.8, -7.68]; if (p) S.b.rod(p, q, 0.07, 0xd9dcda, 4); p = q; } } },
});
