// Turčianske Teplice: žltá prízemná zastávka s červenou ihlanovou strechou, širokým presahom a tmavočervenými vchodmi v nárožiach.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const tteplice = blok({
  nazov: 'Turčianske Teplice', p: [188539253, 488628565], os: [-0.16152, -0.98687], podlazia: 1,
  skryte: [[-33.4, 3.2], [-6.4, -17.8], [1.0, -0.9]],
  obrys: [[11.7, -0.0], [11.7, 12.6], [0.0, 12.6], [0.0, -0.0]],
st: { OM: 0xeace60, SOK: 0x8a5a4a, vs: 0.3, RAM: 0x6b2a28, KR: 0xa8443a, LEM: 0x57282a, DR: 0x6b2426, KM: 0x9a5a48 }, dl: 5,
  D: [[0, 11.7, 0, 12.6, 3.6, 'v', { r: 3, pe: 1.4, pr: 1.4, w: 3.6, dv: 0, bez: 'N', k: [[6.8, 8]] }]], T: [['N', 5.85, 3.5, -1.42, 6, undefined, { bg: '#3a2a26', fg: '#e9cf80' }]],
  e: (S, { F }) => { for (const x of [1.9, 9.8]) { S.b.box(x, F + 1.35, -0.03, 2.9, 2.7, 0.05, 0x6b2426); S.dvere('N', -0.07, x, 1.5, 2.3, { sklo: 1 }); } S.okno('N', 0, 5.85, F + 1.9, 2, 1.4, { n: 3 }); for (const x of [0.1, 11.6]) S.b.box(x, F + 1.7, -0.2, 0.34, 3.4, 0.34, 0x57202a); },
});
