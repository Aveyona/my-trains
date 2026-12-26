// Horná Streda: svetložltá zastávka s hnedou strechou vedľa vyvýšeného nástupišťa.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hstreda = blok({
  nazov: 'Horná Streda', p: [178360915, 486513277], os: [-0.22844, 0.97356], podlazia: 1,
  obrys: [[1.6, 2.4], [-0.0, 2.4], [0.1, 0.0], [5.4, -0.0], [5.3, 1.8], [11.4, 1.8], [11.4, 6.5], [1.5, 6.5]],
st: { OM: 0xe6d8b0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7e5a4a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 1.4, lampy: 0,
  D: [[1.5, 11.4, 0.9, 6.5, 3.7, 's', { r: 2.1, w: 2.9, ow: [1.1, 1.5], k: [[6, 3.5]] }], [0, 5.4, 0, 1, 3, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 0 }], [-18.1, -11.4, 2.8, 10, 3.7, 'q', { r: 2.1, w: 2.8, ow: [1, 1.6] }]], T: [['N', 8, 3, 0.9, 2]],
});
