// Kechnec: krémová prízemná stanica so širokým štítom ku koľaji a sivou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kechnec = blok({
  nazov: 'Kechnec', p: [212761697, 485442645], os: [0.22844, -0.97356], podlazia: 1,
  obrys: [[17.3, -0.0], [17.4, 14.7], [0.0, 14.7], [-0.0, -0.0]],
st: { OM: 0xe6dcbe, SOK: 0x8f8770, vs: 0.6, RAM: 0x57443a, KR: 0x7a7470, LEM: 0x57382c, DR: 0x57342a, KM: 0x9a5444 }, dl: 5,
  D: [[0, 17.4, 0, 14.7, 3.8, 'q', { r: 3.4, w: 3.6, ow: [0.9, 1.1], dv: 4, k: [[6, 8], [11, 8]] }]], T: [['N', 8.7, 4.2, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
