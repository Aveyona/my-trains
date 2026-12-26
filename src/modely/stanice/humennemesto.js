// Humenné mesto: bielo-ružová moderná stanica s plochou strechou a pásom okien.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const humennemesto = blok({
  nazov: 'Humenné mesto', p: [219121781, 489335482], os: [-0.90672, 0.42173], podlazia: 1,
  skryte: [[-101.6, 20.8]],
  obrys: [[0.0, -0.0], [16.7, 0.0], [16.7, 6.7], [0.0, 6.7]],
st: { OM: 0xe0dcd6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0xb57a88, KR: 0x57443a, LEM: 0xd3a0a8, DR: 0x57342a, KM: 0x9a5444 }, dl: 3.2,
  D: [[0, 16.7, 0, 6.7, 4.4, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 10.5, 4.0, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
