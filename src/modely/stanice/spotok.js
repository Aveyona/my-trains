// Studený Potok: dva malé domčeky z červených tehál a bieleho hrazdenia s červenými strechami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const spotok = blok({
  nazov: 'Studený Potok', p: [203545910, 491091251], os: [-0.49258, 0.87027], podlazia: 1,
  obrys: [[0.0, 8.5], [-0.0, -0.0], [18.7, 0.0], [18.8, 7.4], [30.6, 7.4], [30.6, 14.7], [12.6, 14.7], [12.6, 8.5]],
st: { OM: 0xefeae0, SOK: 0x8f3f34, vs: 1.4, RAM: 0x6b3a30, KR: 0xa83f34, LEM: 0x6b2c26 }, dl: 0.9, dlx: [-1, 18.8],
  D: [[0, 18.8, 0, 8.5, 3.8, 's', { r: 2.8, k: [[6, 4.4]] }], [12.6, 30.6, 8.5, 14.7, 3.8, 's', { r: 2.4 }]], T: [['N', 11, 3.45, -0.64, 3.6], ['V', 4.2, 4, 18.8, 3.2]],
  e: (S, { F }) => { for (const [x0, x1, z] of [[0, 18.8, -0.04], [12.6, 30.6, 14.74]]) { for (const y of [1.45, 3.1]) S.b.box((x0 + x1) / 2, F + y, z, x1 - x0, 0.14, 0.06, 0x7a3a30); for (let x = x0; x <= x1; x += 3.02) S.b.box(x, F + 2.6, z, 0.14, 2.4, 0.06, 0x7a3a30); } },
});
