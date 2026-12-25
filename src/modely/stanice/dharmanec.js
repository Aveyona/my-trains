// Dolný Harmanec: krémová prízemná zastávka s hnedočervenou valbovou strechou a kamenným soklom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dharmanec = blok({
  nazov: 'Dolný Harmanec', p: [190568898, 488078302], os: [0.37721, 0.92613], podlazia: 1,
  obrys: [[3.2, 3.2], [3.2, -0.0], [16.6, -0.0], [16.6, 11.5], [8.4, 11.5], [8.4, 9.2], [0.0, 9.2], [0.0, 3.2]],
st: { OM: 0xeadfc0, SOK: 0x7d7a74, vs: 0.9, RAM: 0x57443a, KR: 0x8a4f42, LEM: 0x57342c, DR: 0x6b4a3a, KM: 0x9a9488 }, dl: 6.3,
  D: [[3.2, 16.6, 0, 11.5, 3.7, 'v', { r: 3.2, w: 2.7, k: [[9, 5]] }], [0, 3.3, 3.2, 9.2, 3.4, 'p', { w: 2.6 }]], T: [['N', 6.4, 3.3, -0.62, 3.6], ['N', 14, 3.3, -0.62, 3.2]],
});
