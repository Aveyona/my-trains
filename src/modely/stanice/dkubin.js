// Dolný Kubín: dva biele bloky s plochou strechou, medzi nimi nízka hala s červenou strechou a radom ostrých štítikov nad nástupišťom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dkubin = blok({
  nazov: 'Dolný Kubín', p: [192967590, 492169924], os: [-0.03011, 0.99955], podlazia: 3,
  skryte: [[139.2, -88.8], [-13.6, 68.3], [-44.4, 61.7]],
  obrys: [[0.0, 14.5], [0.0, 0.0], [44.5, 0.0], [44.5, 8.0], [46.1, 8.0], [46.1, 14.8], [44.4, 14.8], [44.4, 14.5], [36.3, 14.5], [22.6, 14.5], [6.3, 14.5]],
st: { OM: 0xecebe5, SOK: 0x8a7a6a, RAM: 0x5a4a42, KR: 0x8f2f2a, LEM: 0x5a4a42 }, dl: 1.5,
  D: [[0, 12.6, 0, 14.5, 8.6, 'p', { w: 2.5, lem: 0xd9d8d0 }], [34.2, 44.5, 0, 14.6, 8.6, 'p', { w: 2.5, lem: 0xd9d8d0 }], [12.6, 34.2, 1.6, 14.5, 4.4, 's', { r: 3.4, w: 2.7, c: 0xdcc58c, ow: [1.7, 1.9] }]],
  T: [['N', 23.4, 3.7, -0.1, 7]], e: (S, { F }) => { const n = 8, w = 21.6 / n; S.b.box(23.4, F + 3.6, 0.8, 21.6, 0.3, 1.8, 0x5a4038); for (let i = 0; i < n; i++) { const x = 12.6 + i * w; S.sedlo(1, 0, 3.4, x, x + w, F + 3.8, F + 5.6, { pe: 0, pr: 0.05, st: 0x8f2f2a, st1: 0 }); S.b.box(x, F + 1.7, 0.2, 0.16, 3.6, 0.16, 0x5a4038); } },
});
