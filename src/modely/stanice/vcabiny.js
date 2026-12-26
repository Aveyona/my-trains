// Vyšné Čabiny: malá krémová zastávka s plochou strechou, tehlovočerveným soklom a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vcabiny = blok({
  nazov: 'Vyšné Čabiny', p: [218972266, 491876989], os: [-0.04903, -0.99880], podlazia: 1,
  obrys: [[-0.0, 4.7], [0.1, 0.0], [7.9, 0.0], [7.9, 4.6]],
st: { OM: 0xe6dcb4, SOK: 0xa8503c, vs: 0.6, RAM: 0x57504a, KR: 0x57443a, LEM: 0xc9bf98, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 7.9, 0, 4.7, 3.6, 'p', { w: 2.9, ow: [1.4, 1.3] }]], T: [['N', 4, 3.3, 0, 1.9]],
});
