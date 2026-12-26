// Krásna Hôrka: biela prízemná stanica s červeným soklom, zamrežovanými oknami a hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const khorka = blok({
  nazov: 'Krásna Hôrka', p: [195455732, 493215470], os: [-0.99302, 0.11797], podlazia: 1,
  obrys: [[1.8, 6.2], [-0.0, 6.2], [0.0, 0.0], [12.7, 0.0], [12.7, 6.2], [6.8, 6.2], [6.8, 9.5], [1.8, 9.5]],
st: { OM: 0xe4e1d8, SOK: 0x8a302c, vs: 0.6, RAM: 0x57443a, KR: 0x7e6256, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 12.7, 0, 6.2, 3.9, 's', { r: 2.3, w: 2.9, ow: [1.1, 1.5], k: [[6, 3]] }], [1.8, 6.8, 6.1, 9.5, 3, 'p', { w: 2.9, ow: [1.4, 1.3] }]], T: [['N', 7, 3.3, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
