// Lipovník: béžová poschodová stanica s plochou strechou a nízkym krídlom s krytým nástupišťom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lipovnik = blok({
  nazov: 'Lipovník', p: [206029081, 486323899], os: [-0.96607, -0.25829], podlazia: 2,
  obrys: [[0.0, 3.6], [1.5, 3.6], [1.5, 0.0], [10.4, 0.0], [10.4, 14.5], [0.1, 14.5]],
st: { OM: 0xd9c4a0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[4.7, 10.4, 0, 14.5, 6.6, 'p', { w: 2.9, ow: [1.1, 1.6], n: 2 }], [0, 4.8, 1.7, 14.5, 3.7, 'p', { w: 2.9, ow: [1.2, 1.3], dv: 3 }]],  T: [['N', 7.6, 3.7, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
