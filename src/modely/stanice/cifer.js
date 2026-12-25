// Cífer: oranžovočervená prízemná stanica s tmavočervenou strechou, ktorá vpredu prečnieva na stĺpikoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cifer = blok({
  nazov: 'Cífer', p: [174865534, 483228363], os: [0.81010, -0.58629], podlazia: 1,
  obrys: [[0.1, 0.0], [0.1, 6.5], [0.0, 14.3], [29.7, 14.3], [29.7, 2.5], [29.7, 0.0]],
st: { OM: 0xd96a40, SOK: 0x7a4a3c, vs: 0.7, RAM: 0x4a3a34, KR: 0x8f3f3c, LEM: 0x57282a, DR: 0x4a3a34 }, dl: 3,
  D: [[0, 29.7, 2.8, 14.3, 4.1, 's', { r: 3.8, w: 3, k: [[18, 10]] }]], K: [[-0.4, 30.1, 0.1, 3, 3.3, 'p', { c: 0x8f3f3c, st: 0x57443a, k: 3.7 }]], T: [['N', 15, 3.05, 0.1, 3.4], ['S', 15, 3.6, 14.95, 3.4], ['V', 8.5, 4.6, 29.7, 3.4]],
});
