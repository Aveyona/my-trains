// Vráble: krémová poschodová stanica so štítom ku koľaji, modrým názvom a nižším bočným krídlom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vrable = blok({
  nazov: 'Vráble', p: [183008527, 482545406], os: [0.02607, -0.99966], podlazia: 2,
  obrys: [[4.9, 11.0], [4.9, 8.2], [-0.0, 8.2], [0.0, 0.0], [13.7, 0.0], [13.7, 11.0]],
st: { OM: 0xe6d9bc, SOK: 0x8a7a68, vs: 0.7, RAM: 0x7a92a0, KR: 0x6b4a3e, LEM: 0x57342a, DR: 0x57443a, KM: 0x9a4a3a }, dl: 4,
  D: [[4.9, 13.7, 0, 11, 6.9, 'q', { r: 2.8, n: 2, w: 2.6, ow: [1.1, 1.7], k: [[13, 9]] }], [0, 5, 0.4, 8.2, 6.4, 's', { r: 2, n: 2, w: 2.6, ow: [1.1, 1.6] }]], T: [['N', 9.3, 4.05, 0, 2.4]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [11, 1]]) S.b.rod([9.3, F + 8.1, z + s * 0.02], [9.3, F + 8.1, z + s * 0.1], 0.3, 0x4a3a32, 14); },
});
