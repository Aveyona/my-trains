// Slavošovce: biela poschodová stanica s malými oknami, štítom ku koľaji a sivou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const slavosovce = blok({
  nazov: 'Slavošovce', p: [202698485, 487194068], os: [-0.73285, 0.68039], podlazia: 2,
  obrys: [[0.0, -0.0], [8.7, -0.0], [8.6, 11.2], [0.0, 11.0]],
st: { OM: 0xe2e2de, SOK: 0x9a9890, vs: 0.6, RAM: 0x8a8a84, KR: 0x74706c, LEM: 0x57504a, DR: 0x57443a, KM: 0x8a5a4c }, dl: 4,
  D: [[0, 8.7, 0, 11.1, 6.8, 'q', { r: 2.9, n: 2, w: 3.6, ow: [0.9, 1.3], dv: 2 }]], T: [['N', 4.35, 4, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [11.1, 1]]) S.b.rod([4.35, F + 8, z + s * 0.02], [4.35, F + 8, z + s * 0.1], 0.28, 0x4a3a32, 14); },
});
