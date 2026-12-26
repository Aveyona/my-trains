// Lada: biela malá čakáreň s plochou strechou a komínom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lada = blok({
  nazov: 'Lada', p: [213590769, 490472510], os: [0.99248, 0.12238], podlazia: 1,
  obrys: [[0.0, 0.0], [7.5, -0.0], [7.5, 4.3], [0.0, 4.3]],
st: { OM: 0xe9e7e2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 7.5, 0, 4.3, 3.3, 'p', { w: 2.9, ow: [1.1, 1.5], dv: 3 }]],  T: [['N', 3.8, 2.9, 0, 1.8]],
});
