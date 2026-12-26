// Spišský Štiavnik: krémová stanica s veľkou hnedočervenou valbovou strechou a vikierom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const spisskystiavnik = blok({
  nazov: 'Spišský Štiavnik', p: [203777810, 490070077], os: [-0.48259, -0.87585], podlazia: 1,
  obrys: [[0.0, -0.0], [13.4, 0.0], [13.6, 9.9], [11.5, 10.0], [11.4, 11.2], [8.1, 11.2], [8.0, 10.0], [4.7, 10.1], [4.7, 8.7], [0.1, 8.7]],
st: { OM: 0xe6dcc0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x84503e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 13.6, 0, 11.2, 3.8, 'v', { r: 4.6, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[6.8, 6.2]] }]],  T: [['N', 8.6, 3.15, 0, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
