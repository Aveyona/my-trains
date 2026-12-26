// Bystričany: krémová prízemná stanica s hnedou strechou, štítom ku koľaji a krytou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bystricany = blok({
  nazov: 'Bystričany', p: [184896526, 486588609], os: [0.51198, -0.85900], podlazia: 1,
  obrys: [[0.0, 11.2], [0.1, 0.0], [8.8, 0.0], [8.6, 11.2]],
st: { OM: 0xe6d8b0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b584e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 2.7,
  D: [[0, 8.8, 1.8, 11.2, 4.2, 'q', { r: 2.8, w: 2.8, ow: [1, 1.6] }]], K: [[0, 8.8, 0, 1.9, 3.1, 'p', { c: 0x6b584e, st: 0xe6dcc0, k: 2.8, dy: 0.5 }]], T: [['N', 4.4, 4, 1.8, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
