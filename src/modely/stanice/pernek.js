// Pernek pri Zohore: opustená hnedastá prízemná stanica so štítom ku koľaji, zarastená kríkmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pernek = blok({
  nazov: 'Pernek pri Zohore', p: [171225125, 483796180], os: [0.76034, -0.64953], podlazia: 1,
  obrys: [[0.0, 0.0], [0.0, 13.5], [11.3, 13.5], [11.3, -0.0]],
st: { OM: 0xb5a58c, SOK: 0x857868, vs: 0.6, RAM: 0x57708a, KR: 0x74604f, LEM: 0x57382c, DR: 0x57708a, KM: 0x8a4a3c }, dl: 4, lampy: 0,
  D: [[0, 11.3, 0, 13.5, 4.5, 'q', { r: 4.2, w: 3.4, ow: [1, 1.7], dv: 2 }]], T: [['N', 5.65, 4.4, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [13.5, 1]]) S.b.rod([5.65, F + 5.6, z + s * 0.02], [5.65, F + 5.6, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
