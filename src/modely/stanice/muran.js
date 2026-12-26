// Muráň: biela stanica s červenohnedou strechou a štítom medzi smrekmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const muran = blok({
  nazov: 'Muráň', p: [200522418, 487403477], os: [-0.61688, -0.78706], podlazia: 1,
  obrys: [[17.4, 7.4], [11.1, 7.3], [11.1, 9.5], [0.0, 9.5], [0.1, 3.5], [6.9, 3.7], [7.0, -0.0], [17.5, 0.2]],
st: { OM: 0xe4e1d8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x84503e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 17.5, 0, 9.5, 3.8, 'q', { r: 3.4, w: 2.9, ow: [1.1, 1.5], k: [[9.2, 5.2]] }]],  T: [['N', 8.8, 3.65, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [9.5, 1]]) S.b.rod([8.8, F + 5.2, z + s * 0.02], [8.8, F + 5.2, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
