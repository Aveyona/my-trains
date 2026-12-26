// Turzovka zastávka: krémová prízemná zastávka s hnedou strechou a krytým bočným vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const turzovkaz = blok({
  nazov: 'Turzovka zastávka', p: [185934682, 493824016], os: [0.99752, -0.07033], podlazia: 1,
  obrys: [[0.0, 0.0], [11.3, 0.1], [11.3, 7.9], [0.0, 7.9]],
st: { OM: 0xded6c0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x75625a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 11.3, 0, 7.9, 4, 's', { r: 2.4, w: 2.9, ow: [1.1, 1.5], k: [[6, 4]] }]], T: [['N', 5, 3.35, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['V', 4, 3.6, 11.3, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
