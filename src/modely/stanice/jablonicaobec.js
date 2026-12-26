// Jablonica obec: malá žltá zastávka so štítom, okrúhlym okienkom a hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const jablonicaobec = blok({
  nazov: 'Jablonica obec', p: [174231786, 486093847], os: [-0.78564, -0.61868], podlazia: 1,
  obrys: [[0.0, 5.5], [-0.0, 0.0], [6.5, 0.0], [6.6, 5.3]],
st: { OM: 0xdfb868, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 6.6, 0, 5.5, 3.4, 'q', { r: 1.9, w: 2.9, ow: [1.1, 1.5], k: [[3.7, 3.0]], dv: 3 }]],  T: [['N', 3.3, 3.25, 0, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [5.5, 1]]) S.b.rod([3.3, F + 4.2, z + s * 0.02], [3.3, F + 4.2, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
