// Brezno mesto: krémová poschodová budova s tmavočerveným soklom, hnedočervenou krížovou strechou a štítom ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const breznom = blok({
  nazov: 'Brezno mesto', p: [196476017, 488041249], os: [-0.11913, -0.99288], podlazia: 2,
  obrys: [[-0.0, 12.5], [0.0, -0.0], [15.7, -0.0], [15.7, 12.5]],
st: { OM: 0xeadfc0, SOK: 0x7a3f3a, vs: 0.9, RAM: 0x57443a, KR: 0x94543f, LEM: 0x57382c, DR: 0x5a3a2e, KM: 0x9a5444 }, dl: 4,
  D: [[0, 15.7, 0, 12.5, 7, 's', { r: 3.4, w: 2.8, k: [[3, 6]] }]], Q: [[3.4, 12.3, 'N', 7, 3.2, 6, { n: 2, m: 3 }]], T: [['N', 7.85, 3.7, -0.06, 4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { S.b.rod([7.85, F + 9, -0.03], [7.85, F + 9, -0.1], 0.34, 0x33383a, 14); },
});
