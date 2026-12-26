// Drienovská Nová Ves: biela dlhá prízemná stanica so stredným štítom, modrým názvom a červenohnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const drienovska = blok({
  nazov: 'Drienovská Nová Ves', p: [212449928, 489116144], os: [0.06468, 0.99791], podlazia: 1,
  obrys: [[0.0, 2.3], [13.6, 2.4], [13.7, -0.0], [23.4, 0.0], [23.4, 2.4], [34.9, 2.3], [35.0, 11.8], [0.1, 11.8]],
st: { OM: 0xeae8e4, SOK: 0xa09a90, vs: 0.5, RAM: 0x6b5a50, KR: 0x844038, LEM: 0x57342a, DR: 0x57342a, KM: 0xb5aca0 }, dl: 4.4,
  D: [[0, 34.9, 2.3, 11.8, 4.4, 's', { r: 3.4, pr: 0.6, w: 3.3, ow: [1.1, 1.8], k: [[6, 7], [28, 7]] }]], Q: [[13.7, 23.4, 'N', 4.6, 3.5, 7, { n: 1, m: 3 }]], T: [['N', 18.5, 4.65, 1.55, 4.4]],
});
