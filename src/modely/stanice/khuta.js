// Katarínska Huta: biela poschodová budova so soklom a hnedou strechou pod lesom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const khuta = blok({
  nazov: 'Katarínska Huta', p: [196359306, 484636989], os: [-0.63123, -0.77560], podlazia: 2,
  obrys: [[22.8, 0.0], [22.8, 6.8], [0.0, 6.8], [0.0, 0.0]],
st: { OM: 0xe6e3da, SOK: 0x9a948a, vs: 0.6, RAM: 0x57443a, KR: 0x8a6a5a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 0.7, lampy: 0,
  D: [[0, 22.8, 0, 6.8, 6, 's', { r: 1.7, w: 2.9, ow: [1.1, 1.5], n: 2 }]], T: [['N', 9, 3.6, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
