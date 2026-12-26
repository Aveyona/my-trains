// Hucín: béžová prízemná stanica so sivou strechou, štítom ku koľaji a dvoma dverami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hucin = blok({
  nazov: 'Hucín', p: [202955728, 485641403], os: [-0.18088, -0.98351], podlazia: 1,
  obrys: [[10.8, 11.0], [0.0, 11.0], [0.0, 5.4], [2.3, 5.4], [2.3, -0.0], [10.9, 0.0]],
st: { OM: 0xdcccb0, SOK: 0x8f8470, vs: 0.6, RAM: 0x6b4a3c, KR: 0x57524e, LEM: 0x4a332a, DR: 0x57302a, KM: 0x8a5a4c }, dl: 1.2,
  D: [[2.3, 10.9, 0, 11, 4.3, 'q', { r: 2.7, w: 2.7, ow: [1, 1.6], dv: 2, k: [[5, 6]] }], [0, 2.4, 5.4, 11, 3, 'p', { w: 2.6, dv: 0 }]], T: [['N', 6.6, 4.1, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [11, 1]]) S.b.rod([6.6, F + 5.8, z + s * 0.02], [6.6, F + 5.8, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
