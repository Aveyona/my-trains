// Považská Bystrica: krémová budova so zeleným obkladom prízemia: poschodová časť, hala so zvislými rebrami a dlhé nízke krídlo s prestrešením.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pbystrica = blok({
  nazov: 'Považská Bystrica', p: [184315841, 491225662], os: [0.87785, 0.47894], podlazia: 2,
  obrys: [[0.2, 12.3], [0.0, 0.0], [46.3, 0.0], [46.3, 3.5], [52.2, 3.4], [59.3, 3.4], [59.3, 0.0], [81.7, 0.0], [81.6, 12.4], [65.8, 12.3], [65.9, 16.8], [56.0, 16.7], [56.0, 17.1], [52.4, 17.1], [48.7, 17.0], [48.7, 16.6], [38.8, 16.5], [38.9, 15.5], [24.1, 15.4], [24.1, 12.6]],
st: { OM: 0xe6e0cf, SOK: 0x5a6a5c, vs: 1.3, RAM: 0x5a5248, KR: 0x7a6e62, LEM: 0x4f4a42 }, dl: 7.7,
  D: [[59.3, 81.7, 0, 12.4, 9, 'v', { r: 2.7 }], [38.8, 59.3, 3.4, 16.8, 10.7, 'p', { n: 2, sk: 'NS', w: 2.4 }], [0, 46.3, 0, 12.4, 4.4, 'v', { r: 2.4, h1: 0 }]],
  K: [[0, 80, -4, 0, 3.5, 'k', { l: 0x57614f, st: 0x57614f, zs: -3.2, k: 5.3, h: 0.45 }]], T: [['N', 53, 4.4, -4, 7], ['S', 49, 8.1, 16.8, 7]],
});
