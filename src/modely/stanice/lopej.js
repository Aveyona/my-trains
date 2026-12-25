// Lopej: biela prízemná zastávka s hrdzavočervenou plechovou strechou, štítom s názvom a krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lopej = blok({
  nazov: 'Lopej', p: [194982113, 488155114], os: [-0.90874, 0.41737], podlazia: 1,
  obrys: [[16.0, 5.3], [16.0, 11.1], [3.9, 11.1], [4.0, 8.6], [0.0, 8.6], [0.1, 2.4], [3.3, 2.4], [3.2, 0.0], [11.7, 0.0], [11.6, 5.2]],
st: { OM: 0xe9e7e2, SOK: 0xa8a59c, vs: 0.4, RAM: 0x3f4440, KR: 0xa8503c, LEM: 0x57382e, DR: 0x57443a, KM: 0x8a4a3a }, dl: 4.6,
  D: [[3.9, 16, 5.2, 11.1, 3.5, 's', { r: 2.2, w: 2.8, k: [[8, 7]] }], [3.2, 11.7, 0, 5.4, 3.6, 'q', { r: 2.4, w: 2.8 }], [0, 4, 2.4, 8.6, 3.4, 's', { r: 1.8, w: 2.6 }]], K: [[11.7, 16, 2.4, 5.3, 3, 'p', { c: 0xa8503c, st: 0xe0ded6, k: 3.6, dy: 0.5 }]], T: [['N', 7.45, 4.2, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
