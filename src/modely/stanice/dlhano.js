// Dlhá nad Oravou: biela prízemná stanica so zelenou strechou, zeleným soklom a krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dlhano = blok({
  nazov: 'Dlhá nad Oravou', p: [194467485, 492647229], os: [-0.98112, 0.19340], podlazia: 1,
  obrys: [[11.0, 13.3], [0.0, 13.3], [0.0, -0.0], [8.6, 0.1], [8.6, 7.1], [11.0, 7.0]],
st: { OM: 0xe9ebe6, SOK: 0x4f6a58, vs: 0.6, RAM: 0x57443a, KR: 0x3f6450, LEM: 0x2f4a3c, DR: 0x57302a, KM: 0x9a5444 }, dl: 2, lampy: 0,
  D: [[0, 8.6, 1.6, 13.3, 4.2, 'q', { r: 2.9, w: 2.8, ow: [1, 1.6], k: [[6, 8]] }], [8.5, 11, 7, 13.3, 3.4, 's', { r: 1.2, w: 2.9, ow: [1.1, 1.5], dv: 0 }]], K: [[0, 8.6, 0, 1.7, 3.2, 'p', { c: 0x3f6450, st: 0x57443a, k: 2.8, dy: 0.5 }]], T: [['N', 4.3, 3.1, -0.05, 4]],
});
