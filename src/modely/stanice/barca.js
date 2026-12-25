// Barca: krémová prízemná stanica s plochou strechou a dvoma malými bielymi štítmi nad stredom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const barca = blok({
  nazov: 'Barca', p: [212757623, 486793821], os: [0.23297, 0.97249], podlazia: 1,
  obrys: [[51.6, 15.4], [51.6, 3.3], [46.5, 3.3], [46.5, 0.0], [31.1, -0.0], [31.1, 3.3], [30.1, 3.3], [0.0, 3.3], [-0.0, 15.4], [30.2, 15.4]],
st: { OM: 0xe0d4b6, SOK: 0x8a7f6c, RAM: 0x57483c, LEM: 0x9a8a70, DR: 0x57443a }, dl: 11.8,
  D: [[0, 51.6, 3.3, 15.4, 4, 'p', { ow: [1.9, 1.6], w: 3.3 }], [31.1, 46.5, 0, 3.4, 3.9, 'p', { ow: [2, 1.8], w: 3 }], [14, 21, 5, 13, 5.8, 'q', { r: 1.8, c: 0xefeee8, kr: 0x8a867c, n: 1, dv: 0, bez: 'NSZV' }], [27, 34, 5, 13, 5.8, 'q', { r: 1.8, c: 0xefeee8, kr: 0x8a867c, n: 1, dv: 0, bez: 'NSZV' }]], T: [['N', 38.8, 3.35, 0, 4], ['N', 10, 3.45, 3.3, 5]],
  e: (S, { F }) => { for (const x of [17.5, 30.5]) S.okno('N', 5, x, F + 5.3, 2.6, 0.9, { n: 3, p: 0, par: 0 }); },
});
