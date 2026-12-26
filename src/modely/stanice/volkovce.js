// Volkovce: žltá prízemná stanica s hnedou strechou, okrúhlym okienkom v štíte a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const volkovce = blok({
  nazov: 'Volkovce', p: [184628611, 483466129], os: [0.92044, 0.39087], podlazia: 1,
  obrys: [[9.4, 13.2], [0.0, 13.2], [0.2, 0.1], [9.4, -0.0]],
st: { OM: 0xe9cf7c, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 3,
  D: [[0, 9.4, 0, 13.2, 4.4, 'q', { r: 2.9, w: 2.8, ow: [1, 1.6], dv: 2, k: [[6, 6], [3.5, 8]] }]], T: [['N', 4.7, 3.75, 0, 1.8]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [13.2, 1]]) S.b.rod([4.7, F + 5.8, z + s * 0.02], [4.7, F + 5.8, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
