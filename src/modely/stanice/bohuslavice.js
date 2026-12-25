// Trenčianske Bohuslavice: biely poschodový dom s hnedočervenými lemami, štítmi a malým krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bohuslavice = blok({
  nazov: 'Trenčianske Bohuslavice', p: [178740707, 488016320], os: [0.60751, -0.79431], podlazia: 2,
  skryte: [[-65.4, 3.4], [-6.8, 4.1], [51.5, -26.5]],
  obrys: [[0.3, 0.8], [4.0, 0.9], [6.8, 1.1], [6.9, 0.0], [13.8, 0.3], [13.8, 0.8], [13.8, 12.9], [6.8, 12.9], [6.7, 12.2], [-0.0, 12.5]],
st: { OM: 0xefebdf, SOK: 0xb58a70, vs: 1, RAM: 0x6b4238, KR: 0x8a6a5c, LEM: 0x7a332c, KM: 0xc9a090 }, dl: 4.4,
  D: [[0, 13.8, 0.9, 12.7, 7.2, 's', { r: 3.2, w: 2.5, k: [[3, 6], [5, 7]] }]], Q: [[6.9, 13.6, 'N', 7.2, 3, 6, { m: 2 }], [6.9, 13.6, 'S', 7.2, 3, 6, { m: 2 }]], T: [['N', 10.2, 4.35, 0.15, 5.4]],
  e: (S, { F }) => { S.sedlo(1, -1.6, 0.4, 8.9, 11.6, F + 2.8, F + 3.7, { pe: 0.25, pr: 0.1, st1: 0 }); for (const x of [9.1, 11.4]) S.b.box(x, F + 1.4, -1.4, 0.16, 2.8, 0.16, 0x6b4238); for (const x of [0, 13.8]) for (const z of [0.9, 12.7]) for (let y = 1.0; y < 7; y += 0.7) S.b.box(x, F + y, z, 0.6, 0.42, 0.6, 0xc9a48c); },
});
