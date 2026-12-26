// Bujakovo zastávka: okrový dom so štítom pri trati, s dverami v podkroví a drevenými schodmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bujakovo = blok({
  nazov: 'Bujakovo zastávka', p: [196883871, 488206327], os: [-0.91719, 0.39846], podlazia: 1,
  obrys: [[5.6, 0.0], [5.2, 15.3], [0.0, 15.3], [0.2, 0.0]],
st: { OM: 0xd9a868, SOK: 0xa8916c, vs: 0.4, RAM: 0xe0d2b4, KR: 0x6b3f36, LEM: 0x57282a, DR: 0x4a2c26, KM: 0x8a5444 }, dl: 2.6,
  D: [[-5.2, 5.6, 0, 15.3, 3.3, 'q', { r: 4, bez: 'S', w: 2.9, k: [[1.6, 7]] }]], T: [],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const T = 0x4a2c26; S.dvere('S', 15.3, 0.2, 1, 2, {}); kv(-0.4, 0.8, 3.3, 5.3, 15.3, 15.38, T); kv(-0.5, 1.1, 3.1, 3.25, 15.3, 16.4, T); for (let i = 0; i < 11; i++) kv(1.1 + i * 0.3, 1.45 + i * 0.3, 2.95 - i * 0.28, 3.02 - i * 0.28, 15.5, 16.4, T); S.b.rod([1, F + 4.1, 16.4], [4.4, F + 1, 16.4], 0.04, T, 6); S.b.rod([4.4, F, 16.4], [4.4, F + 1, 16.4], 0.04, T, 6); S.b.rod([1, F, 16.35], [1, F + 4.1, 16.35], 0.06, T, 6); },
});
