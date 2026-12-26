// Zlaté Moravce závody: dlhá žltá prízemná stanica so sivou strechou, modrými názvami a krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zmzavody = blok({
  nazov: 'Zlaté Moravce závody', p: [184024921, 483969497], os: [0.71976, 0.69422], podlazia: 1,
  skryte: [[18.0, -99.1], [8.7, -214.0]],
  obrys: [[4.9, 0.0], [4.9, 3.1], [15.6, 3.1], [15.6, 10.3], [0.0, 10.3], [0.0, 0.1]],
st: { OM: 0xe6cf94, SOK: 0x8a7a68, vs: 0.6, RAM: 0x57443a, KR: 0x84848a, LEM: 0x57504a, DR: 0x57382c, KM: 0x9a5444 }, dl: 5, dlx: [-28, 17],
  D: [[-26.1, 15.6, 1.2, 10.3, 4, 'v', { r: 2.4, pe: 0.9, w: 3.2, ow: [1.3, 1.5], dv: 5, k: [[-10, 6]] }]], K: [[-6, 4.9, -0.6, 1.3, 3.2, 'p', { c: 0x84848a, st: 0x57443a, k: 3.6, dy: 0.5 }]], T: [['N', 9, 3.4, 1.2, 4], ['Z', 5.7, 3.35, -26.1, 4]],
});
