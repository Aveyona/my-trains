// Dobrá: hnedastá prízemná stanica s plochou strechou medzi stromami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dobra = blok({
  nazov: 'Dobrá', p: [220239513, 484072504], os: [-0.95220, 0.30547], podlazia: 1,
  obrys: [[15.7, 10.0], [-0.0, 10.0], [0.1, 0.0], [15.7, -0.0]],
st: { OM: 0xc4a888, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0xb5ae9e, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 15.7, 0, 10.0, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 9.9, 3.4, 0, 1.8]],
});
