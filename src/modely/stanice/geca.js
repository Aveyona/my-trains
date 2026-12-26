// Geča: béžová hranatá budova s plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const geca = blok({
  nazov: 'Geča', p: [212965983, 486280276], os: [0.33509, 0.94219], podlazia: 1,
  obrys: [[7.8, 5.9], [-0.0, 5.9], [0.0, 0.0], [7.8, 0.0]],
st: { OM: 0xcbbfa6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 3.2, lampy: 0,
  D: [[0, 7.8, 0, 5.9, 4.2, 'p', { w: 2.9, ow: [1.1, 1.5], dv: 3 }]],  T: [['N', 3.9, 3.8, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
