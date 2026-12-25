// Strekov: biela stanica z hladkých kvádrov: poschodový stred s plochou strechou, nízke krídla a stĺporadie.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const strekov = blok({
  nazov: 'Strekov', p: [184002246, 478998765], os: [-0.82921, -0.55894], podlazia: 2,
  obrys: [[0.1, 0.1], [23.3, 0.1], [38.6, 0.0], [47.5, -0.0], [47.3, 8.7], [38.7, 8.7], [23.1, 8.7], [0.0, 8.7]],
st: { OM: 0xefeee9, SOK: 0x8f8c84, RAM: 0x57504a, LEM: 0xc9c7bf, DR: 0x5a463c, KM: 0x9a5444 }, dl: 7,
  D: [[20, 34, 0, 8.7, 7.3, 'p', { w: 2.8, k: [[31, 6]] }], [0, 20, 0, 8.7, 4, 'p', { w: 3 }], [34, 47.4, 2.4, 8.7, 4, 'p', { w: 3 }]], K: [[34, 47.4, 0, 2.5, 3.5, 'k', { l: 0xe3e1da, c: 0x8a867c, pod: 0xd9d6cc, st: 0xefeee9, zs: 0.4, k: 2.7, rs: 0.2 }]], T: [['N', 27, 4.4, 0, 5]],
  e: (S, { F }) => { S.zabradlie([[1, -3.4], [22, -3.4]], { c: 0x4a4f50 }); S.zabradlie([[28, -3.4], [46, -3.4]], { c: 0x4a4f50 }); },
});
