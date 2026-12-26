// Nové Sady: sivobéžová prízemná stanica s hnedou strechou, štítom a okrúhlym okienkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nsady = blok({
  nazov: 'Nové Sady', p: [179800412, 484144374], os: [-0.42994, -0.90286], podlazia: 1,
  obrys: [[8.8, 11.3], [0.0, 11.3], [0.4, 0.0], [9.4, 0.2]],
st: { OM: 0xccc2ae, SOK: 0x8f8776, vs: 0.6, RAM: 0xb5ae9e, KR: 0x5f4d44, LEM: 0x4a332a, DR: 0x57382c, KM: 0x9a4a3a }, dl: 3.4,
  D: [[0.1, 9.2, 0, 11.3, 4.3, 'q', { r: 2.9, w: 2.8, ow: [1.1, 1.6], k: [[6, 6]] }]], T: [['N', 4.65, 4.1, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [11.3, 1]]) S.b.rod([4.65, F + 5.8, z + s * 0.02], [4.65, F + 5.8, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
