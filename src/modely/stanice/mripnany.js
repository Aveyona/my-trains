// Malé Ripňany: svetloružová prízemná stanica so štítom ku koľaji a hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const mripnany = blok({
  nazov: 'Malé Ripňany', p: [179856011, 484758535], os: [-0.02078, -0.99978], podlazia: 1,
  obrys: [[0.1, 0.0], [8.6, -0.0], [8.5, 11.1], [0.0, 11.1]],
st: { OM: 0xe2cdb8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x74544a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 8.6, 0, 11.1, 4.3, 'q', { r: 2.9, w: 2.8, ow: [1, 1.6], dv: 3, k: [[5, 7]] }]], T: [['N', 4.3, 4.05, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [11.1, 1]]) S.b.rod([4.3, F + 5.8, z + s * 0.02], [4.3, F + 5.8, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
