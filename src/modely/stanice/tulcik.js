// Tulčík: biela prízemná stanica so svetlou plechovou strechou a dvoma štítmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const tulcik = blok({
  nazov: 'Tulčík', p: [213068897, 490882853], os: [-0.00601, -0.99998], podlazia: 1,
  obrys: [[0.0, 8.9], [0.1, -0.0], [16.8, 0.0], [17.0, 8.9]],
st: { OM: 0xe6e3da, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0xa8a8a4, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 16.9, 0, 8.9, 4, 's', { r: 2.8, w: 2.9, ow: [1.1, 1.5], dv: 3, k: [[8, 4.5]] }]], T: [['N', 12, 3.35, 0, 1.4]],
});
