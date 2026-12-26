// Hurbanovo: biela poschodová stanica s hnedými štítmi, nízkymi krídlami a dlhým prístreškom po celej dĺžke.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hurbanovo = blok({
  nazov: 'Hurbanovo', p: [182032928, 478767522], os: [-0.24984, 0.96829], podlazia: 2,
  obrys: [[19.0, 11.0], [10.5, 11.0], [10.5, 8.1], [-0.0, 8.0], [0.1, -0.0], [33.9, 0.0], [34.0, 8.1], [19.0, 8.2]],
st: { OM: 0xe9e8e2, SOK: 0x8a7a6c, vs: 0.5, RAM: 0xd9d4c8, KR: 0x7c5240, LEM: 0x57342a, DR: 0x57382c, KM: 0x8a5a4c }, dl: 3.8,
  D: [[10.5, 21, 0, 11, 7.6, 'q', { r: 3, n: 2, w: 3 }], [20.9, 34, 0, 8.1, 3.9, 'p', { w: 3 }], [0, 10.6, 0, 8, 3.7, 'p', { w: 3 }]], K: [[4, 34, -3.2, 0.1, 3.4, 'k', { l: 0xc9c9c2, c: 0xb5b5b0, pod: 0xc9c9c2, st: 0x57636b, zs: -2.7, k: 5, h: 0.5 }]], T: [['N', 15.7, 7.7, 0, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [11, 1]]) S.b.rod([15.75, F + 9, z + s * 0.02], [15.75, F + 9, z + s * 0.1], 0.36, 0x4a3a32, 16); },
});
