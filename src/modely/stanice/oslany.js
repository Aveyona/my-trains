// Oslany: sivobéžová prízemná stanica so štítom ku koľaji a tabuľou s historickým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const oslany = blok({
  nazov: 'Oslany', p: [184644393, 486413134], os: [0.79114, -0.61163], podlazia: 1,
  obrys: [[7.2, -0.0], [7.3, 12.2], [0.6, 12.2], [-0.0, 0.1]],
st: { OM: 0xd2c8b4, SOK: 0x9a8a78, vs: 0.6, RAM: 0x57443a, KR: 0x8a7468, LEM: 0x57382c, DR: 0x57382c, KM: 0x8a5a4c }, dl: 3.8,
  D: [[0.2, 7.3, 0, 12.2, 4.1, 'q', { r: 2.5, w: 2.4, ow: [1.1, 1.5], k: [[3.7, 7]] }]], T: [['N', 3.75, 3.95, 0, 2.4]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [12.2, 1]]) S.b.rod([3.75, F + 5.4, z + s * 0.02], [3.75, F + 5.4, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
