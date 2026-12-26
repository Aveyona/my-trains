// Dolný Štál: biely poschodový dom so štítom ku koľaji, hnedou strechou a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dstal = blok({
  nazov: 'Dolný Štál', p: [177432790, 479515619], os: [-0.86371, -0.50399], podlazia: 2,
  obrys: [[8.8, 11.1], [0.1, 11.1], [-0.0, 0.0], [8.6, -0.0]],
st: { OM: 0xe2dfd8, SOK: 0x8a857c, vs: 0.6, RAM: 0x57443a, KR: 0x8e5a48, LEM: 0x57382c, DR: 0x57342a, KM: 0xb5aca0 }, dl: 5,
  D: [[0, 8.7, 0, 11.1, 6.7, 'q', { r: 3, n: 2, w: 3.6, ow: [1.3, 1.3], k: [[6, 6]] }]], T: [['N', 4.35, 4, 0, 3]],
});
