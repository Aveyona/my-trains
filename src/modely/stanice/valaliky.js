// Valaliky: biela prízemná zastávka s hnedou strechou, stredným štítom ku koľajam a ošúchanou omietkou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const valaliky = blok({
  nazov: 'Valaliky', p: [212875135, 486470099], os: [0.28328, 0.95904], podlazia: 1,
  obrys: [[-0.0, 8.4], [0.0, 0.0], [17.8, 0.0], [17.8, 4.9], [19.7, 4.9], [19.7, 8.4]],
st: { OM: 0xe6dfd0, SOK: 0x9a9488, vs: 0.8, RAM: 0x57443a, KR: 0x7a4c3e, LEM: 0x4a2c24, KM: 0x9a5444 }, dl: 7.2,
  D: [[0, 17.8, 0.7, 8.4, 3.9, 's', { r: 2.4, w: 2.9, k: [[5, 5], [12, 4]] }], [17.8, 19.7, 4.9, 8.4, 3.2, 'p']], Q: [[5.4, 12.4, 'N', 4.1, 2.8, 4.6, { n: 1, m: 2 }]], T: [['N', 8.9, 4.45, -0.05, 2.8, undefined, { bg: '#e6dfd0', fg: '#2f2c28' }]],
  e: (S, { F }) => { S.b.box(6.6, F + 1.5, -0.06, 1.6, 1.3, 0.02, 0xa9a69e).box(11.4, F + 3.5, -0.06, 1.2, 0.8, 0.02, 0xb5b0a6); },
});
