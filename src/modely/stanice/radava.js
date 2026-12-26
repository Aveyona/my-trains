// Radava: drobná žltkastá zastávka so štítom ku koľaji a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const radava = blok({
  nazov: 'Radava', p: [183055017, 480980229], os: [0.99563, 0.09343], podlazia: 1,
  obrys: [[6.4, -0.0], [6.4, 3.5], [0.0, 3.5], [0.0, -0.0]],
st: { OM: 0xd9cba0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a4038, LEM: 0x7a302c, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 6.4, 0, 3.5, 3.4, 'q', { r: 1.9, w: 2.8, ow: [1.1, 1.3], k: [[2, 1.8]] }]], T: [['N', 3.2, 3.35, 0, 1.6]],
});
