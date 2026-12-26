// Nižný Hrabovec: sivozelená stanica s plochou strechou, vyššou strednou časťou a názvom na prednej hale.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nhrabovec = blok({
  nazov: 'Nižný Hrabovec', p: [217517167, 488568320], os: [0.93835, -0.34568], podlazia: 1,
  obrys: [[0.0, 13.7], [37.7, 13.7], [37.6, -0.0], [0.0, 0.0]],
st: { OM: 0xc3c8b4, SOK: 0x7a8070, vs: 0.5, RAM: 0xe0e0d8, LEM: 0x8f967f, DR: 0x57504a }, dl: 5.4,
  D: [[0, 37.6, 0, 13.7, 4.3, 'p', { w: 3, ow: [1.8, 1.7], lh: 0.7 }], [8, 28, 4.5, 13, 7, 'p', { n: 2, w: 3, ow: [1.8, 1.2], lh: 0.4 }]], T: [['N', 30, 4.65, -0.4, 5], ['Z', 7, 4.65, -0.4, 5]],
});
