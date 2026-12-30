// Číž kúpele: ružovobéžová zastávka s tmavou strechou, stupňovitým štítom s názvom a stĺpikovou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ciz = blok({
  nazov: 'Číž kúpele', p: [202778186, 483050741], os: [0.90568, 0.42397], podlazia: 1,
  obrys: [[0.0, -0.0], [25.4, 0.0], [25.4, 11.7], [14.0, 11.7], [14.0, 6.7], [0.0, 6.7]],
st: { OM: 0xe0c4ac, SOK: 0xa08a78, vs: 0.8, RAM: 0x57443c, KR: 0x4f443e, LEM: 0x57302a, DR: 0x4a3a34, KM: 0x9a7a60 }, dl: 9,
  D: [[0, 14, 1.8, 6.7, 4.8, 's', { r: 2.2, w: 2.9 }], [14, 25.4, 0, 11.7, 4.2, 'v', { r: 4.3, w: 2.9, k: [[19, 6]] }]], K: [[0, 14, -0.2, 1.9, 3.1, 'p', { c: 0x4f443e, st: 0xc97a50, k: 3.5, dy: 0.6 }]],
  e: (S, { F }) => { for (const [w, y] of [[6, 4.4], [4, 5.1], [2.2, 5.7]]) S.b.box(19.7, F + y, 11.9, w, 0.75, 0.4, 0xe0c4ac).box(19.7, F + y + 0.4, 11.9, w + 0.2, 0.08, 0.5, 0x8a4a3c); S.tab('ČÍŽ KÚPELE', 2.6, 0.5, 19.7, F + 4.8, 12.16, 0, { bg: '#e0c4ac', fg: '#3a322c' }); S.tab('ČÍŽ KÚPELE', 4, 0.6, 19.7, F + 3.6, -0.66, Math.PI, { bg: '#2549a0' }); },
});
