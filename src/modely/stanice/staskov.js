// Staškov: biela prízemná stanica s jasnočervenou sedlovou strechou a okrúhlym okienkom v štíte.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const staskov = blok({
  nazov: 'Staškov', p: [186901334, 494234749], os: [0.93881, -0.34443], podlazia: 1,
  obrys: [[0.0, 0.0], [15.4, 0.0], [15.4, 12.0], [0.0, 12.0]],
st: { OM: 0xe9ebee, SOK: 0xa8a8a8, vs: 0.6, RAM: 0xeeeeea, KR: 0x9c3438, LEM: 0x8a3030, DR: 0x8a3a34, KM: 0x9a5444 }, dl: 4.2,
  D: [[0, 15.4, 0, 12, 4.2, 's', { r: 4.2, pe: 0.9, w: 3, k: [[5, 7]] }]], T: [['N', 7.7, 3.7, 0, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [x, s] of [[0, -1], [15.4, 1]]) S.b.rod([x + s * 0.02, F + 6, 6], [x + s * 0.1, F + 6, 6], 0.4, 0x9aa0a4, 16); },
});
