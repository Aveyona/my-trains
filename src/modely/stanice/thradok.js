// Tekovský Hrádok: krémová poschodová stanica s hnedou strechou, štítom, modrým názvom a drevenou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const thradok = blok({
  nazov: 'Tekovský Hrádok', p: [185547360, 481588893], os: [0.09275, 0.99569], podlazia: 2,
  obrys: [[0.1, 1.1], [4.4, 1.1], [4.4, -0.0], [10.7, 0.0], [10.7, 0.9], [18.9, 0.9], [18.9, 10.9], [10.6, 10.9], [10.6, 11.8], [4.9, 11.8], [4.9, 11.1], [-0.0, 11.2]],
st: { OM: 0xe9e0c4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x7a3430, KR: 0x5f4c48, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 2.8,
  D: [[0, 10.7, 0.9, 11.1, 5.6, 's', { r: 2.6, w: 2.9, ow: [1.1, 1.5], n: 2, k: [[3, 6]] }], [4.4, 10.7, 0, 11.8, 5.8, 'q', { r: 2.1, w: 2.8, ow: [1, 1.6], n: 2 }]], K: [[10.7, 18.9, 1, 9, 3.3, 'k', { l: 0x6b4434, c: 0x7a5a4c, pod: 0x8a6a50, st: 0x57342a, zs: 1.3, k: 2.7, h: 0.35 }]], T: [['N', 7.5, 3.5, 0, 2.4]],
});
