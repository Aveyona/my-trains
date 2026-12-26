// Sološnica: biela prízemná stanica so štítom, modrými dverami a hnedou strechou medzi stromami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const solosnica = blok({
  nazov: 'Sološnica', p: [172262846, 484710324], os: [0.89613, -0.44379], podlazia: 1,
  obrys: [[0.0, 0.0], [17.6, 0.0], [17.6, 13.0], [0.0, 13.0]],
st: { OM: 0xdfddd4, SOK: 0x8a867e, vs: 0.6, RAM: 0x4a6f94, KR: 0x7a6256, LEM: 0x57443a, DR: 0x3f6a94, KM: 0x9a5444 }, dl: 4.6,
  D: [[0, 9.6, 0, 13, 4.2, 'q', { r: 3.2, w: 3, ow: [1, 1.7], dv: 2 }], [9.5, 17.6, 1, 12, 3.9, 's', { r: 3, w: 2.8, ow: [1.1, 1.5], k: [[13, 6.5]] }]], T: [['N', 4.8, 4.05, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [13, 1]]) S.b.rod([4.8, F + 5.8, z + s * 0.02], [4.8, F + 5.8, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
