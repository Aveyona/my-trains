// Kraľovany zastávka: opustená béžová zastávka so škvárobetónovým štítom a hnedočervenou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kralovanyz = blok({
  nazov: 'Kraľovany zastávka', p: [191469025, 491789535], os: [0.64639, -0.76301], podlazia: 1,
  obrys: [[5.4, -0.0], [0.0, -0.0], [0.0, 10.4], [5.4, 10.4]],
st: { OM: 0xcfc09c, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a403a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 5.4, 0, 10.4, 4, 'q', { r: 2, w: 2.6, ow: [1.1, 1.3], cs: 0x8a867e, dv: 2 }]], T: [['V', 5, 3.2, 5.4, 2.6]],
});
