// Vítkovce: krémová prízemná stanica s vysokou svetlou plechovou strechou a krytým nárožím na stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vitkovce = blok({
  nazov: 'Vítkovce', p: [207184703, 489258670], os: [-0.99656, 0.08292], podlazia: 1,
  obrys: [[13.1, 0.0], [13.6, 10.4], [-0.0, 10.6], [0.1, 0.0]],
st: { OM: 0xe4d2a2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0xb0aca0, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 13.4, 1.7, 10.5, 4, 'v', { r: 3.8, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[8, 6]] }]], K: [[0, 7.5, 0.1, 1.8, 3.2, 'p', { c: 0xb0aca0, st: 0xe4d2a2, k: 2.4, dy: 0.5 }]], T: [['N', 9.5, 3.4, 1.7, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
