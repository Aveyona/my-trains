// Mládzovo: krémová prízemná zastávka s hnedou strechou a červenými oknami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const mladzovo = blok({
  nazov: 'Mládzovo', p: [197025565, 484362925], os: [-0.84550, -0.53397], podlazia: 1,
  obrys: [[12.7, 6.1], [0.0, 6.3], [-0.0, 0.0], [12.5, -0.0]],
st: { OM: 0xe4dcc2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x8a3430, KR: 0x8a5e4e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 12.6, 0, 6.2, 3.8, 's', { r: 2.2, w: 2.9, ow: [1.1, 1.5], k: [[4, 3], [9, 3]] }]], T: [['N', 4, 3.2, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
