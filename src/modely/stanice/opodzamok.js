// Oravský Podzámok: krémová prízemná stanica so zelenou strechou s veľkým presahom, štítom a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const opodzamok = blok({
  nazov: 'Oravský Podzámok', p: [193636925, 492612275], os: [-0.34484, 0.93866], podlazia: 1,
  obrys: [[19.6, 11.1], [-0.0, 11.1], [0.1, 0.0], [17.5, -0.0], [17.4, 1.3], [19.6, 1.4]],
st: { OM: 0xe9e4cc, SOK: 0x57685c, vs: 0.6, RAM: 0x4a342c, KR: 0x3f5f4e, LEM: 0x2f4a3c, DR: 0x4a302a, KM: 0x9a5444 }, dl: 3.8,
  D: [[0, 19.6, 0.4, 11.1, 4, 'v', { r: 3.2, pe: 1.4, w: 3.1, ow: [1.6, 1.7], dv: 3 }]], Q: [[11.4, 18, 'N', 4, 2.7, 6, { n: 1, m: 2 }]], T: [['N', 6, 3.45, -0.95, 5, undefined, { h: 0.8 }]],
});
