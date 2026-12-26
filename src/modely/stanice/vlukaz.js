// Veľká Lúka: opustená biela zastávka s ošúchanou omietkou a štítom ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vlukaz = blok({
  nazov: 'Veľká Lúka', p: [191541525, 486307899], os: [-0.20188, 0.97941], podlazia: 1,
  skryte: [[-41.2, -174.7], [9.0, -264.3]],
  obrys: [[0.0, 6.9], [0.0, -0.0], [8.8, 0.0], [8.8, 6.9]],
st: { OM: 0xd4d1c8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x5f524c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 8.8, 0, 6.9, 4, 'q', { r: 2.7, w: 2.8, ow: [1, 1.6] }]], T: [['N', 4.4, 3.8, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
