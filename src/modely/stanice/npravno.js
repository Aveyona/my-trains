// Nitrianske Pravno: sivobiela poschodová konečná stanica so štítom ku koľaji a oranžovou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const npravno = blok({
  nazov: 'Nitrianske Pravno', p: [186346238, 488644494], os: [0.02958, -0.99956], podlazia: 2,
  obrys: [[0.3, 11.1], [0.0, 0.1], [8.5, -0.0], [8.5, 11.1]],
st: { OM: 0xdddad2, SOK: 0x8a857c, vs: 0.6, RAM: 0xeae8e2, KR: 0xa85a40, LEM: 0x57382c, DR: 0x57382c, KM: 0x9a5444 }, dl: 4,
  D: [[0, 8.5, 0, 11.1, 6.7, 'q', { r: 3.3, n: 2, w: 3.4, ow: [1.4, 1.3], dv: 0 }]], T: [['N', 4.25, 4, 0, 4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
