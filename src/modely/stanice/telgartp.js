// Telgárt penzión: plechový prístrešok s modrou tabuľou, za ním biely domček so zelenou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const telgartp = blok({
  nazov: 'Telgárt penzión', p: [201993878, 488518777], os: [-0.36762, 0.92998], podlazia: 1,
  skryte: [[-61.8, -240.7]],
  obrys: [[0.0, 8.6], [0.0, -0.0], [6.1, -0.0], [5.7, 2.5], [10.3, 2.8], [10.1, 8.8]],
st: { OM: 0xeae8e0, SOK: 0xb5b0a2, vs: 0.5, RAM: 0x57443a, KR: 0x3f6b57, LEM: 0x33453c, DR: 0x57443a }, dl: 10.6, dlx: [10, 17], lampy: 0,
  D: [[0, 6, 0, 8.7, 3.6, 'v', { r: 1.6, h1: 0.2, w: 2.8 }], [5.8, 10.2, 2.7, 8.8, 3.3, 'v', { r: 2, h0: 0.2, w: 2.6 }], [12, 14.8, -8.2, -6.2, 2.3, 'p', { c: 0x9aa0a6, bez: 'NSZV', dv: 0, vs: 0, pe: 0.12, lh: 0.14 }]],
  e: (S, { F }) => { const b = S.b; b.box(13.4, F + 1.05, -8.23, 1.7, 2.1, 0.06, 0x24282b); for (const x of [12.05, 14.75, 12.5, 14.3]) b.box(x, F + 1.12, -8.27, 0.14, 2.24, 0.1, 0x5a3028); for (const x of [11.98, 14.82]) for (let i = 0; i < 9; i++) b.box(x, F + 1.15, -8.05 + i * 0.22, 0.03, 2.2, 0.05, 0x7d848a); S.tab('Telgárt penzión', 2.7, 0.42, 13.4, F + 2.2, -8.38, Math.PI, { bg: '#2549a0' }); },
});
