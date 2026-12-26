// Dudince: dlhá moderná stanica so zasklenou stenou, hrubým lemom plochej strechy a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dudince = blok({
  nazov: 'Dudince', p: [188889943, 481671302], os: [-0.58890, 0.80820], podlazia: 1,
  obrys: [[0.0, 11.0], [-0.0, -0.0], [32.6, 0.0], [32.6, 11.0]],
st: { OM: 0xc4c0b8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57504a, KR: 0x57443a, LEM: 0xd4d2ca, DR: 0x57342a, KM: 0x9a5444 }, dl: 5,
  D: [[0, 32.6, 1.2, 11, 4.2, 'p', { sk: 'NS', w: 2.7, lh: 1, dv: 0, pe: 0.9, lem: 0xd4d2ca }]], T: [['N', 9, 5, 0.2, 3.2]],
});
