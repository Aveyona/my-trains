// Plavecké Podhradie: biela prízemná stanica so štítom ku koľaji a hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const plpodhradie = blok({
  nazov: 'Plavecké Podhradie', p: [172509523, 484828484], os: [0.18757, -0.98225], podlazia: 1,
  obrys: [[0.0, 13.1], [0.0, 0.0], [12.4, -0.0], [12.4, 13.1]],
st: { OM: 0xdfdcd2, SOK: 0x9a948a, vs: 0.5, RAM: 0xb5b0a4, KR: 0x7e5244, LEM: 0x57382c, DR: 0x8a857c, KM: 0x8a5a4c }, dl: 3.8,
  D: [[0, 12.4, 0, 13.1, 4.1, 'q', { r: 3.6, w: 3.4, ow: [1.1, 1.5], dv: 3, k: [[4, 6], [8.6, 8]] }]], T: [['N', 6.2, 4.1, 0, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
