// Hrinište: nízka biela budova výhybne s plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hriniste = blok({
  nazov: 'Hrinište', p: [217759267, 486524446], os: [-0.93447, 0.35604], podlazia: 1,
  obrys: [[0.1, 0.1], [30.9, 0.0], [30.6, 11.0], [-0.0, 11.0]],
st: { OM: 0xe0dcd2, SOK: 0x9a948a, vs: 0.4, RAM: 0x9a4a3c, LEM: 0xb0705c, DR: 0x57443a }, dl: 5,
  D: [[0, 30.8, 0, 11, 3.7, 'p', { w: 3.4, ow: [1.4, 1], dv: 5, lh: 0.5 }]], T: [['N', 9, 3.25, 0, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
