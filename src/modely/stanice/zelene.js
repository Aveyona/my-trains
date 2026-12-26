// Zelené: okrová prízemná stanica so štítom, okrúhlym okienkom a dlhou krytou čakárňou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zelene = blok({
  nazov: 'Zelené', p: [197696929, 484293651], os: [-0.80059, 0.59922], podlazia: 1,
  obrys: [[0.0, 0.0], [8.5, 0.0], [8.5, 4.8], [21.1, 4.8], [21.1, 11.0], [-0.0, 11.0]],
st: { OM: 0xd9b880, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x5f504a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4,
  D: [[0, 8.5, 0, 11, 4.4, 'q', { r: 2.8, w: 2.8, ow: [1, 1.6], k: [[4.2, 5], [6, 8]] }], [8.4, 21.1, 6.4, 11, 3.6, 's', { r: 1.7, w: 2.9, ow: [1.1, 1.5] }]], K: [[8.5, 21.1, 4.6, 6.5, 3.1, 'p', { c: 0x5f504a, st: 0xd9b880, k: 3, dy: 0.4 }]], T: [['N', 4.25, 4.1, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [11, 1]]) S.b.rod([4.25, F + 5.7, z + s * 0.02], [4.25, F + 5.7, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
