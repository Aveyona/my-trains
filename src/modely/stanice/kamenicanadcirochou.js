// Kamenica nad Cirochou: biela stanica so štítom ku koľaji, plechovou strechou a modrým názvom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const kamenicanadcirochou = blok({
  nazov: 'Kamenica nad Cirochou', p: [219912343, 489339237], os: [0.98075, -0.19528], podlazia: 1,
  obrys: [[0, 0], [9, 0], [9, 10], [0, 10]],
st: { OM: 0xeceae4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0xa3a8aa, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 9, 0, 10, 3.8, 'q', { r: 2.6, w: 2.9, ow: [1.1, 1.5], k: [[4.9, 5.5]] }]],  T: [['N', 4.5, 3.65, 0, 4.2]],
  e: (S, { F }) => { for (const [z, s] of [[0, -1], [10, 1]]) S.b.rod([4.5, F + 4.9, z + s * 0.02], [4.5, F + 4.9, z + s * 0.1], 0.32, 0x4a3a32, 14); },
});
