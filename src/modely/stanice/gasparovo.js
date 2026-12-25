// Gašparovo: okrový prízemný domček so štítom ku koľaji, názvom nad dverami a hnedočervenou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const gasparovo = blok({
  nazov: 'Gašparovo', p: [197456984, 488271488], os: [-0.88269, 0.46996], podlazia: 1,
  obrys: [[0.0, 2.2], [9.7, 2.2], [9.7, 0.1], [18.4, 0.0], [18.3, 11.2], [0.0, 11.2]],
st: { OM: 0xdba868, SOK: 0xa87f58, vs: 0.4, RAM: 0x57392c, KR: 0x8a4c3c, LEM: 0x4a2c24, DR: 0x57342a, KM: 0x57443c }, dl: 5,
  D: [[9.7, 18.4, 0, 11.2, 3.8, 'q', { r: 3, w: 2.8, k: [[12.5, 6]] }], [0, 9.8, 2.2, 11.2, 3.5, 's', { r: 2.7, w: 3, k: [[5, 6]] }]], T: [['N', 14, 4.05, 0, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { S.okno('N', 0, 14, F + 5.3, 0.8, 0.9, { n: 1, p: 0, par: 0 }); },
});
