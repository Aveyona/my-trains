// Cinobaňa: opustená žltkastá zastávka so štítom ku koľaji a prázdnymi oknami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cinobana = blok({
  nazov: 'Cinobaňa', p: [196583693, 484464101], os: [-0.91373, -0.40633], podlazia: 1,
  obrys: [[0.0, 0.0], [8.7, 0.0], [8.7, 11.1], [-0.0, 11.1]],
st: { OM: 0xdcc592, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x8a7a60, KR: 0x74564a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 8.7, 0, 11.1, 5.1, 'q', { r: 3.2, w: 2.8, ow: [1, 1.6] }]], T: [['N', 4.35, 3.85, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
