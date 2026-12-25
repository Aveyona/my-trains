// Zvolen mesto: krémová prízemná zastávka s tehlovým soklom, hnedou strechou a názvom na štíte.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zvolenm = blok({
  nazov: 'Zvolen mesto', p: [191321396, 485772366], os: [0.16056, 0.98703], podlazia: 1,
  obrys: [[0.0, 0.0], [20.2, 0.0], [20.2, 10.5], [20.2, 11.8], [3.9, 11.8], [0.0, 11.8], [0.0, 9.3]],
st: { OM: 0xeadfb8, SOK: 0x8a4a3c, vs: 0.9, RAM: 0xefeadc, KR: 0x8a5a48, LEM: 0x6b3f30, DR: 0x5a3a2c }, dl: 0.8, lampy: 0,
  D: [[0, 20.2, 0.5, 11.8, 3.9, 's', { r: 3.2, w: 2.9, k: [[14, 8]] }]], T: [['Z', 6.15, 4.6, 0, 4.4], ['N', 10, 3.45, -0.15, 4]],
});
