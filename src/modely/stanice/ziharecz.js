// Žihárec zastávka: žltá zastávka s okrúhlym okienkom v štíte a hnedou strechou v záhrade.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ziharecz = blok({
  nazov: 'Žihárec zastávka', p: [178958612, 480705438], os: [-0.50706, -0.86191], podlazia: 1,
  obrys: [[6.5, 6.4], [-0.0, 6.4], [0.0, 0.0], [6.5, 0.0]],
st: { OM: 0xe6cf8c, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x745648, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 6.5, 0, 6.4, 4, 'q', { r: 2.2, w: 2.8, ow: [1, 1.6], k: [[4.5, 4]] }]], T: [['N', 3.25, 3.8, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [6.4, 1]]) S.b.rod([3.25, F + 5, z + s * 0.02], [3.25, F + 5, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
