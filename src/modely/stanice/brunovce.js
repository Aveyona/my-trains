// Brunovce: krémová prízemná stanica s červenými dverami a sivohnedou sedlovou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const brunovce = blok({
  nazov: 'Brunovce', p: [178458615, 486830104], os: [0.01555, -0.99988], podlazia: 1,
  skryte: [[49.0, -25.1], [68.6, -26.0], [3.1, -7.7], [36.0, -1.4]],
  obrys: [[0.2, 13.4], [-0.0, 1.9], [9.9, 1.7], [10.0, 0.0], [12.6, 0.0], [12.5, 1.6], [20.1, 1.8], [20.1, 13.4]],
st: { OM: 0xe6d9bc, SOK: 0xa39a88, vs: 0.7, RAM: 0x8a3f34, KR: 0x6f665e, LEM: 0x7a4034, DR: 0xa03f34, KM: 0xd9cdb4 }, dl: 3.6,
  D: [[0, 20.1, 1.8, 13.4, 4.4, 's', { r: 3.4, w: 2.9, k: [[6, 7], [12, 7], [17, 9]] }], [10, 12.6, 0, 1.9, 3, 'p', { w: 2 }]], T: [['N', 5, 3.8, 1.2, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 7.6, 4.2, 0, 3.6]],
});
