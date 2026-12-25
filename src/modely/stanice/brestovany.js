// Brestovany: žltá prízemná stanica s červenohnedou sedlovou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const brestovany = blok({
  nazov: 'Brestovany', p: [176911733, 483823110], os: [-0.43104, 0.90233], podlazia: 1,
  skryte: [[86.5, -27.9], [45.7, -28.0], [46.9, -9.9]],
  obrys: [[0.0, 0.0], [24.5, -0.0], [24.6, 12.4], [0.0, 12.4]],
st: { OM: 0xeed9a0, SOK: 0x9a8a6c, vs: 0.7, RAM: 0x5a3f34, KR: 0xa05a44, LEM: 0x57352c }, dl: 10,
  D: [[0, 24.6, 0, 12.4, 4.2, 's', { r: 3.4, w: 3, k: [[9, 6], [17, 7]] }]], T: [['N', 12, 3.6, -0.65, 4.4], ['Z', 6.2, 4.6, 0, 4]],
});
