// Lietavská Lúčka: krémová stanica so zelenými obkladmi, sivou strechou a veľkým štítom s názvom ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lietavska = blok({
  nazov: 'Lietavská Lúčka', p: [187187483, 491755591], os: [-0.18487, -0.98276], podlazia: 1,
  obrys: [[0.0, 0.7], [10.9, 0.7], [10.9, -0.0], [19.4, 0.0], [19.4, 0.6], [24.5, 0.6], [24.5, 9.3], [18.7, 9.3], [18.7, 11.5], [10.2, 11.5], [10.3, 9.2], [-0.0, 9.2]],
st: { OM: 0xe9e4d4, SOK: 0x46564c, vs: 0.8, RAM: 0xe0ddd2, KR: 0x5c605a, LEM: 0x2f4a40, DR: 0x4a302a, KM: 0x57504a }, dl: 3.6,
  D: [[0, 24.5, 0.7, 9.2, 4.2, 's', { r: 3.7, w: 3, dolu: [1.1, 0x46564c], k: [[21, 5]] }]], Q: [[10.9, 19.4, 'N', 4.2, 3.9, 6, { n: 1, m: 3 }]], T: [['N', 15.15, 4.6, -0.06, 5.2]],
});
