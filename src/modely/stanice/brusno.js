// Brusno kúpele: zelená zastávka zo 70. rokov s presklenou halou, vysunutou plochou strechou na mohutných nosníkoch a veľkým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const brusno = blok({
  nazov: 'Brusno kúpele', p: [193862038, 487919853], os: [-0.05454, 0.99851], podlazia: 1,
  obrys: [[38.3, 0.0], [38.4, 10.4], [0.0, 10.4], [0.0, -0.0]],
st: { OM: 0x8fce96, SOK: 0x6f9a74, vs: 0.3, RAM: 0xe6e9e2, LEM: 0x8fce96, DR: 0x57605a }, dl: 6.2,
  D: [[0, 30, 2.4, 10.4, 3.9, 'p', { sk: 'NS', w: 2.6, lh: 0.8 }], [30, 38.4, 4, 10.4, 3.9, 'p', { w: 2.8, lh: 0.8 }]], K: [[0, 38.4, -1.4, 2.5, 3.9, 'k', { l: 0x8fce96, c: 0x8a9488, pod: 0xb5dcb6, st: 0x8fce96, zs: 0.4, k: 6.2, h: 0.55, rs: 0.22 }]], T: [['N', 35.4, 3.5, -1.5, 3.6, 'BRUSNO']],
  e: (S, { F }) => { for (let i = 0; i <= 12; i++) S.b.box(0.6 + i * 3.1, F + 3.62, -0.2, 0.42, 0.62, 3.6, 0x7fc088); S.tab('BRUSNO KÚPELE', 11, 1.1, 15, F + 5.2, -0.6, Math.PI, { bg: '#dfeee6', fg: '#2549a0' }); for (const x of [10, 15, 20]) S.b.box(x, F + 4.6, -0.5, 0.08, 1, 0.08, 0x6b7178); S.b.box(37.9, F + 0.9, 1.4, 0.4, 1.8, 5, 0xc9c4b8); },
});
