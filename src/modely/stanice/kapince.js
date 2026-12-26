// Kapince: sivobiela prízemná stanica so štítom ku koľaji a hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kapince = blok({
  nazov: 'Kapince', p: [179815206, 484473917], os: [-0.16483, -0.98632], podlazia: 1,
  obrys: [[9.7, 0.0], [0.0, -0.0], [0.0, 12.3], [9.7, 12.3]],
st: { OM: 0xd9d4c6, SOK: 0x8a7a6a, vs: 0.5, RAM: 0x7a4a3a, KR: 0x7e5a48, LEM: 0x57382c, DR: 0x57382c, KM: 0x9a5a48 }, dl: 4,
  D: [[0, 9.7, 0, 12.3, 4.2, 'q', { r: 3.1, w: 2.8, ow: [1.1, 1.6], k: [[3, 7], [7, 7]] }]], T: [['N', 4.85, 4, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [12.3, 1]]) S.b.rod([4.85, F + 5.7, z + s * 0.02], [4.85, F + 5.7, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
