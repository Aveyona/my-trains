// Vlachovo: sivomodrá prízemná stanica so sivou strechou pod lesom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vlachovo = blok({
  nazov: 'Vlachovo', p: [203901210, 487951911], os: [0.61777, 0.78636], podlazia: 1,
  obrys: [[20.4, 9.1], [-0.0, 9.1], [0.0, -0.0], [20.5, -0.0]],
st: { OM: 0xc3ced2, SOK: 0x8a9498, vs: 0.6, RAM: 0x57636a, KR: 0x9a9690, LEM: 0x57504a, DR: 0x57443a, KM: 0x9a5444 }, dl: 5,
  D: [[0, 20.4, 0, 9.1, 3.9, 's', { r: 2.5, w: 3.2, ow: [1.2, 1.5], k: [[7, 4.5], [13, 4.5]] }]], T: [['N', 10.2, 3.25, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
