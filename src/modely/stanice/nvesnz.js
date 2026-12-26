// Nová Ves nad Žitavou: ružovobéžová poschodová stanica so štítom ku koľaji, tehlovým soklom a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nvesnz = blok({
  nazov: 'Nová Ves nad Žitavou', p: [183210784, 482922447], os: [0.53372, -0.84566], podlazia: 2,
  obrys: [[-0.0, 0.0], [8.2, -0.0], [8.4, 10.6], [0.0, 11.0]],
st: { OM: 0xecd4c0, SOK: 0x9a5648, vs: 0.8, RAM: 0x7a3a34, KR: 0x864c3e, LEM: 0x57302a, DR: 0x8a302c, KM: 0x9a5444 }, dl: 4.4,
  D: [[0, 8.3, 0, 10.8, 6.9, 'q', { r: 2.9, n: 2, w: 2.5, ow: [0.9, 1.5], k: [[6, 7]] }]], T: [['N', 4.15, 4.05, 0, 3.8]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [10.8, 1]]) S.b.rod([4.15, F + 8.1, z + s * 0.02], [4.15, F + 8.1, z + s * 0.1], 0.28, 0x4a3a32, 14); },
});
