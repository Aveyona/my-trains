// Veľká Paka: biela prízemná stanica s červenými dverami a oknami a hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vpaka = blok({
  nazov: 'Veľká Paka', p: [174037661, 480385614], os: [-0.95601, -0.29332], podlazia: 1,
  obrys: [[12.6, 6.3], [0.4, 6.6], [0.0, 0.0], [12.7, 0.0]],
st: { OM: 0xeae9e5, SOK: 0x7a746c, vs: 0.6, RAM: 0x7a302c, KR: 0x7a5044, LEM: 0x57342a, DR: 0x8a2e2a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 12.6, 0, 6.4, 4, 's', { r: 2.2, w: 2.9, ow: [1.1, 1.5], k: [[8, 3.2]] }]], T: [['N', 5, 3.4, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
