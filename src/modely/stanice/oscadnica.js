// Oščadnica: tehlovočervený domček so štítom ku koľaji, svetločervenou strechou a podstienkom s bielymi stĺpikmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const oscadnica = blok({
  nazov: 'Oščadnica', p: [188323550, 494155821], os: [0.32930, 0.94423], podlazia: 1,
  obrys: [[2.9, 5.3], [3.1, -0.0], [7.4, 0.0], [7.4, 2.9], [13.8, 2.9], [13.7, 11.2], [8.3, 11.1], [8.3, 14.0], [7.6, 14.0], [7.5, 19.0], [2.4, 19.0], [2.5, 13.9], [1.7, 13.9], [1.8, 13.2], [-0.0, 13.1], [0.1, 10.1], [1.7, 10.1], [1.8, 5.4]],
st: { OM: 0xbc6458, SOK: 0x9a948a, vs: 0.5, RAM: 0xe9e4d8, KR: 0xa04a46, LEM: 0x6b322e, DR: 0x57302a, KM: 0x8a4034 }, dl: 2.6,
  D: [[1.9, 7.5, 0, 19, 4, 'q', { r: 2.9, w: 2.6, t: 1, cs: 0x86302e, k: [[4.7, 8]] }], [7.4, 13.8, 2.9, 11.2, 3.9, 's', { r: 2.9, w: 2.7, t: 1 }], [0, 2, 5.4, 13.1, 3, 'p', { w: 3, t: 1 }]], K: [[7.4, 13.8, 0.3, 3, 3.2, 'p', { c: 0xa04a46, st: 0xd9d2c2, k: 2.1, dy: 0.7 }]], T: [['N', 4.7, 3.95, 0, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { S.b.rod([4.7, F + 5.4, -0.03], [4.7, F + 5.4, -0.1], 0.36, 0xd8d2c4, 14); },
});
