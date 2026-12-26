// Lúčnica nad Žitavou: malá biela zastávka s tehlovou strechou a modrým názvom v štíte.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lucnica = blok({
  nazov: 'Lúčnica nad Žitavou', p: [182834198, 482173387], os: [0.18981, -0.98182], podlazia: 1,
  obrys: [[12.1, 0.0], [12.1, 5.2], [0.0, 5.2], [0.0, 0.0]],
st: { OM: 0xe6e4da, SOK: 0x8a8278, vs: 0.6, RAM: 0x57443a, KR: 0x8a5646, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 12.1, 0, 5.2, 3.5, 's', { r: 2, w: 3, ow: [1.1, 1.3], k: [[3, 2.6]] }]], Q: [[4, 8.6, 'N', 3.6, 1.8, 4, { n: 1, m: 1 }]], T: [['N', 6.3, 3.4, -0.75, 3.4]],
});
