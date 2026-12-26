// Veľké Ripňany: ošúchaná ružová prízemná stanica s hnedou strechou a štítom ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vripnany = blok({
  nazov: 'Veľké Ripňany', p: [179815873, 485001154], os: [-0.03582, 0.99936], podlazia: 1,
  skryte: [[84.8, -94.1]],
  obrys: [[9.1, 11.1], [0.0, 11.1], [-0.0, 0.0], [9.1, 0.0]],
st: { OM: 0xc99c88, SOK: 0x8a7268, vs: 0.6, RAM: 0x57443a, KR: 0x6b5148, LEM: 0x57342a, DR: 0x57382c, KM: 0x8a4a3c }, dl: 4.4,
  D: [[0, 9.1, 0, 11.1, 4.2, 'q', { r: 2.9, w: 2.8, ow: [1, 1.7], on: { sam: 0xb5806c } }]], T: [['N', 4.55, 4.05, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [11.1, 1]]) S.b.rod([4.55, F + 5.7, z + s * 0.02], [4.55, F + 5.7, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
