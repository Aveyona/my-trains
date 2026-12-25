// Lipany: svetlozelená budova s tehlovým soklom: poschodový stred, nízke krídla so sedlovými strechami a dlhá veranda.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lipany = blok({
  nazov: 'Lipany', p: [209603276, 491520531], os: [-0.86864, -0.49544], podlazia: 2,
  obrys: [[38.4, 0.6], [49.3, 0.6], [49.2, 11.4], [0.0, 11.4], [0.0, 0.0], [38.4, 0.0]],
st: { OM: 0xdfe6d0, SOK: 0x7a4a3c, vs: 1.2, RAM: 0xefeee8, KR: 0x9a5040, LEM: 0x5a3228 }, dl: 5,
  D: [[11, 38.4, 0, 11.4, 6.6, 's', { r: 2.6, k: [[17, 5], [32, 7]] }], [0, 11, 0, 11.4, 4.2, 's', { r: 2.8 }], [38.4, 49.3, 0.6, 11.4, 4.2, 's', { r: 2.8 }]],
  K: [[-0.5, 49.8, -3.6, 0, 3.2, 'p', { c: 0x5a4a42, k: 4.4 }]], T: [['Z', 5.7, 4.6, 0, 3.4], ['V', 6, 4.6, 49.3, 3.4], ['N', 24.7, 3, -3.6, 3.4]],
});
