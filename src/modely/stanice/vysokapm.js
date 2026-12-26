// Vysoká pri Morave: okrová prízemná zastávka so štítom ku koľaji, okrúhlym okienkom a názvami na dvoch stenách.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vysokapm = blok({
  nazov: 'Vysoká pri Morave', p: [169137002, 483336711], os: [0.95026, 0.31146], podlazia: 1,
  obrys: [[0.3, 1.6], [-0.0, 14.7], [11.1, 14.7], [11.1, 0.0]],
st: { OM: 0xd9b468, SOK: 0xa07c5a, vs: 0.6, RAM: 0x57382c, KR: 0x8a4a38, LEM: 0x57302a, DR: 0x4a302a, KM: 0xc9c4ba }, dl: 1.8, lampy: 0,
  D: [[0, 11.1, 0.8, 14.7, 4.1, 'q', { r: 3.2, w: 3.3, ow: [1.1, 1.7], k: [[3, 6], [4, 11]] }]], T: [['N', 5.55, 3.95, 0.8, 4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['V', 7.7, 3.6, 11.1, 4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 7.7, 3.6, 0, 4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0.8, -1], [14.7, 1]]) S.b.rod([5.55, F + 5.4, z + s * 0.02], [5.55, F + 5.4, z + s * 0.1], 0.34, 0x4a3a32, 14); },
});
