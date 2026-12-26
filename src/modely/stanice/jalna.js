// Jalná: malá krémová zastávka s hrubým červeným lemom šikmej strechy a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const jalna = blok({
  nazov: 'Jalná', p: [189554703, 485873205], os: [0.85134, 0.52461], podlazia: 1,
  obrys: [[0.0, 9.5], [0.0, 0.0], [13.6, 0.0], [13.6, 9.5]],
st: { OM: 0xe9dfca, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x8a302e, KR: 0x57443a, LEM: 0x8a302e, DR: 0x57302a, KM: 0x9a5444 }, dl: 3.2, lampy: 0,
  D: [[0, 13.6, 0, 9.5, 3.4, 'p', { w: 4, ow: [1, 0.9], dv: 2, lh: 0.8, pe: 0.6, lem: 0x8a302e }]], T: [['N', 6.8, 2.75, 0, 1.8]],
});
