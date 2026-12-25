// Šenkvice: žltooranžový poschodový dom s bielymi lemami, červenou strechou a štítmi, vedľa neho nové prestrešenie.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const senkvice = blok({
  nazov: 'Šenkvice', p: [173463326, 483018389], os: [-0.82236, -0.56896], podlazia: 2,
  skryte: [[23.6, -28.4], [33.2, 1.0]],
  obrys: [[7.4, 12.7], [7.4, 11.5], [-0.0, 11.5], [0.0, 0.0], [16.2, 0.0], [16.2, 12.7]],
st: { OM: 0xecb856, SOK: 0x8a8274, vs: 0.9, RAM: 0xefeadf, KR: 0xa8523c, LEM: 0x6b4a3a, KM: 0xb5654e }, dl: 6.2,
  D: [[0, 16.2, 0.7, 12.4, 7.4, 's', { r: 3.4, w: 2.6, k: [[4, 7], [8, 5]] }]], Q: [[8.4, 15.6, 'N', 7.4, 3.6, 6, { m: 2 }], [8.4, 15.6, 'S', 7.4, 3.6, 6, { m: 2 }]], K: [[18.7, 37.6, -3.2, 5.7, 3.7, 'k', { l: 0x6d7276, c: 0x9aa0a2, pod: 0xb5b9b8, st: 0x57606a, zs: 1.2, k: 5.6 }]], T: [['N', 12, 4.35, -0.05, 4.4], ['V', 6.5, 4.4, 16.2, 4]],
  e: (S, { F }) => { S.b.box(8.1, F + 4.05, 0.64, 16.3, 0.2, 0.16, 0xf0ece0); for (const x of [0, 16.2]) for (const z of [0.7, 12.4]) for (let y = 1.0; y < 7.2; y += 0.7) S.b.box(x, F + y, z, 0.6, 0.42, 0.6, 0xf0ece0); },
});
