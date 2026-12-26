// Jablonov nad Turňou: moderná presklená stanica s bielym lemom strechy.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const jablonovnadturnou = blok({
  nazov: 'Jablonov nad Turňou', p: [206901827, 485993228], os: [0.99939, -0.03485], podlazia: 1,
  obrys: [[0.0, 18.5], [0.0, 0.0], [16.9, -0.0], [16.9, 1.6], [16.9, 14.9], [16.9, 18.5]],
st: { OM: 0xd9d6cc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57636b, KR: 0x57443a, LEM: 0xe6e4de, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 16.9, 0, 18.5, 4.6, 'p', { sk: 'N', w: 3, ow: [1.4, 1.6], lh: 0.8, dv: 3 }]],  T: [['N', 10.6, 4.75, 0, 3.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
