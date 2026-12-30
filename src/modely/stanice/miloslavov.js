// Miloslavov: biela prízemná zastávka s hnedočervenou strechou a okrúhlym okienkom v štíte.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const miloslavov = blok({
  nazov: 'Miloslavov', p: [173019339, 480854540], os: [-0.68981, -0.72399], podlazia: 1,
  skryte: [[2.8, 2.8]],
  obrys: [[8.4, 0.0], [8.3, 5.5], [0.0, 5.5], [0.0, 0.0]],
st: { OM: 0xeae9e4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57302a, KR: 0x8e4e3e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 8.4, 0, 5.5, 3.8, 's', { r: 2.2, w: 2.9, ow: [1.1, 1.5] }], [14.7, 27, 1.9, 10.2, 2.8, 's', { r: 1.8, w: 2.9, ow: [1.1, 1.5] }]], T: [['N', 4.2, 2.2, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
