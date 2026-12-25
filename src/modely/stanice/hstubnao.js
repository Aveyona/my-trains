// Horná Štubňa obec: ružová prízemná zastávka s vysunutou strechou na stĺpoch, otvoreným podstienkom a malými okienkami v štítovej stene.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hstubnao = blok({
  nazov: 'Horná Štubňa obec', p: [188777044, 488309151], os: [0.57302, -0.81954], podlazia: 1,
  obrys: [[20.1, 0.0], [20.1, 9.5], [20.1, 10.1], [15.6, 10.1], [15.6, 10.9], [0.0, 10.9], [0.0, 0.0]],
st: { OM: 0xdc9f8c, SOK: 0xb58478, vs: 0.4, RAM: 0x57504a, LEM: 0xa89a88, DR: 0x57443a }, dl: 1.8, lampy: 0,
  D: [[0, 20.1, 3.4, 10.1, 3.6, 'p', { w: 2.9, ow: [1.6, 1.2], bez: 'ZV' }], [0, 0.35, 0, 3.5, 3.6, 'p', { bez: 'NSZV', dv: 0 }], [19.75, 20.1, 0, 3.5, 3.6, 'p', { bez: 'NSZV', dv: 0 }]], K: [[0, 20.1, -0.3, 3.5, 3.6, 'k', { l: 0xa89a88, c: 0x8a857a, pod: 0xc9b8a8, st: 0xc9beb0, zs: 0.3, k: 3.3, h: 0.45, rs: 0.17 }]], T: [['N', 10, 3.45, -0.4, 5]],
  e: (S, { F }) => { for (const [d, k] of [['Z', 0], ['V', 20.1]]) for (const z of [4.6, 5.9, 7.2, 8.5]) S.okno(d, k, z, F + 2.9, 0.7, 0.5, { n: 1, p: 0, par: 0 }); },
});
