// Okoč: biela prízemná stanica so širokým štítom ku koľaji a hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const okoc = blok({
  nazov: 'Okoč', p: [177949106, 478961374], os: [-0.30072, -0.95371], podlazia: 1,
  obrys: [[0.0, 11.1], [0.0, 0.0], [8.6, 0.1], [8.6, 5.1], [10.5, 5.1], [10.5, 10.3], [8.6, 10.3], [8.6, 11.1]],
st: { OM: 0xe4e1d6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x74584c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 8.6, 0, 11.1, 4.4, 'q', { r: 2.9, w: 2.8, ow: [1, 1.6], dv: 2 }], [8.5, 10.5, 5.1, 10.3, 3, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 0 }]], T: [['N', 4.3, 4.15, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [11.1, 1]]) S.b.rod([4.3, F + 5.9, z + s * 0.02], [4.3, F + 5.9, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
