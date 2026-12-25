// Beňuš: béžová prízemná zastávka s ošúchanou omietkou, tehlovočervenou sedlovou strechou a výklenkom s vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const benus = blok({
  nazov: 'Beňuš', p: [197614193, 488286097], os: [-0.95697, -0.29018], podlazia: 1,
  obrys: [[11.8, 6.1], [7.0, 6.2], [0.2, 6.2], [-0.0, 0.0], [12.4, 0.0], [12.4, 6.1]],
st: { OM: 0xd3c4a8, SOK: 0xa89c86, vs: 0.5, RAM: 0x57392e, KR: 0xa85c44, LEM: 0x5a3a2c, DR: 0x57342a, KM: 0x9a5a48 }, dl: 5.3, dlx: [-2, 13],
  D: [[0, 12.4, 0, 6.2, 3.5, 's', { r: 2.2, pr: 0.7, w: 2.5, dv: 0, k: [[6, 4.4]] }]], T: [['N', 2.3, 3.2, -0.62, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 3.1, 3.9, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { S.b.box(6.2, F + 1.4, -0.02, 2.5, 2.8, 0.05, 0x4a4038); S.dvere('N', -0.05, 6.2, 1.3, 2.2, { sklo: 0 }); for (const [x, y, w, h] of [[10, 0.7, 1.6, 0.4], [3.6, 0.6, 0.9, 0.35]]) S.b.box(x, F + y, -0.012, w, h, 0.02, 0xa88f78); },
});
