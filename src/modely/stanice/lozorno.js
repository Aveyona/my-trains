// Lozorno: svetložltá prízemná stanica so štítom ku koľaji, dvoma dverami a okrúhlym okienkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lozorno = blok({
  nazov: 'Lozorno', p: [170422797, 483371122], os: [0.86602, -0.50002], podlazia: 1,
  obrys: [[9.2, 0.0], [9.2, 11.5], [0.0, 11.5], [0.0, 0.0]],
st: { OM: 0xeadbb0, SOK: 0x9a9084, vs: 0.7, RAM: 0x57443a, KR: 0x7e5a4a, LEM: 0x57382c, DR: 0x57443a, KM: 0x9a5444 }, dl: 5,
  D: [[0, 9.2, 0, 11.5, 4.3, 'q', { r: 2.9, w: 3, ow: [1.1, 1.7], dv: 2, k: [[6, 7]] }]], T: [['N', 4.6, 4.1, 0, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [11.5, 1]]) S.b.rod([4.6, F + 5.8, z + s * 0.02], [4.6, F + 5.8, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
