// Piešťany: žltá poschodová budova s hnedou strechou, vyšším stredom s názvom a svetlým betónovým prestrešením.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const piestany = blok({
  nazov: 'Piešťany', p: [178148980, 485960091], os: [0.44281, -0.89661], podlazia: 2,
  skryte: [[137.1, 25.7], [120.4, 41.8]],
  obrys: [[0.0, 11.6], [0.0, 0.0], [37.7, 0.0], [61.0, 0.0], [68.5, 0.0], [68.5, 11.7], [62.0, 11.7], [43.8, 11.7], [43.8, 15.8], [37.6, 15.8], [22.0, 15.8], [22.0, 11.6]],
st: { OM: 0xe9cd84, SOK: 0x8a6a50, vs: 1, RAM: 0xefeadb, KR: 0x7a5040, LEM: 0x5a3a2e }, dl: 8.8,
  D: [[0, 68.5, 0, 11.7, 7.2, 's', { r: 3, w: 3.1, k: [[10, 5], [56, 7]] }], [22, 43.8, 11.7, 15.8, 4.2, 'p']],
  Q: [[27, 41, 'S', 7.6, 0.5, 5, { m: 5 }]], K: [[-3, 72, -8, -1.6, 4, 'k', { l: 0xd9d5c9, pod: 0xcfcabd, st: 0xc9c4b6, zs: -4.8, k: 7.4, rs: 0.22, h: 0.55 }]], T: [['N', 34, 9.1, -0.5, 6]],
  e: (S, { F }) => { S.stena(28, 40, -0.4, 4, F + 9.9); S.plocha(28, 40, -0.4, 4, F + 9.9, { h: 0.25 }); S.rad('N', -0.4, 28.6, 39.4, F + 6, 1.3, 1.7, 4); S.dvere('N', -0.4, 34, 2.2, 2.6, { sklo: 1 }); },
});
