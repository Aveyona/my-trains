// Sečovská Polianka: ošúchaná biela prízemná stanica s plechovou stanovou strechou a červeným soklom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const spolianka = blok({
  nazov: 'Sečovská Polianka', p: [216941314, 487764008], os: [0.09391, 0.99558], podlazia: 1,
  obrys: [[5.6, -0.0], [5.3, 2.0], [9.8, 2.2], [9.5, 13.3], [0.0, 12.9], [0.6, -0.0]],
st: { OM: 0xdcdad4, SOK: 0x8a4a40, vs: 0.6, RAM: 0x57443a, KR: 0x8a9298, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 9.6, 2, 13.1, 4, 'v', { r: 3.2, pe: 0.7, w: 2.9, ow: [1.1, 1.5] }], [0.6, 5.5, 0, 2.1, 3.2, 'p', { w: 2.9, ow: [1.4, 1.3] }]], T: [['N', 3, 2.95, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
