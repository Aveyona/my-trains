// Gemer: ošúchaná béžová prízemná stanica so štítom ku koľaji a prízemným krídlom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const gemer = blok({
  nazov: 'Gemer', p: [203451744, 484546589], os: [-0.32131, 0.94698], podlazia: 1,
  obrys: [[-0.0, 0.8], [5.6, 0.8], [5.6, 0.0], [11.7, 0.0], [11.8, 6.7], [0.2, 6.7]],
st: { OM: 0xd9c49e, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x746a60, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[5.6, 11.8, 0, 6.7, 4.1, 'q', { r: 2.1, w: 2.8, ow: [1, 1.6] }], [0, 5.7, 0.8, 6.7, 3.8, 's', { r: 2, w: 2.9, ow: [1.1, 1.5], k: [[3, 3.6]] }]], T: [['N', 8.7, 3.85, 0, 1.7, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
