// Šarišské Michaľany: biela stanica so sivou plechovou strechou, červenými dverami a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sarisskemichalany = blok({
  nazov: 'Šarišské Michaľany', p: [211399854, 490653753], os: [-0.99427, 0.10694], podlazia: 1,
  obrys: [[0.0, 0.0], [15.3, 0.0], [15.3, 10.8], [0.0, 10.8]],
st: { OM: 0xeceae4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x8a302c, KR: 0x8f9498, LEM: 0x57342a, DR: 0x8a302c, KM: 0x9a5444 }, dl: 4,
  D: [[0, 15.3, 0, 10.8, 3.8, 's', { r: 3.1, w: 2.9, ow: [1.1, 1.5], k: [[7.7, 5.9]] }]],  T: [['N', 9.6, 3.15, 0, 3.6]],
});
