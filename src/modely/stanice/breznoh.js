// Brezno-Halny: žltý domček so štítom ku koľaji, pieskovcovými nárožiami, okrúhlym okienkom a nízkym krídlom pod červenou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const breznoh = blok({
  nazov: 'Brezno-Halny', p: [196650393, 488176365], os: [0.98847, 0.15139], podlazia: 1,
  obrys: [[11.9, 0.2], [12.1, 6.2], [0.0, 6.2], [0.1, 0.0]],
st: { OM: 0xeace74, SOK: 0xc9a070, vs: 0.6, RAM: 0xe9e6dc, KR: 0x9a4440, LEM: 0x7a322e, DR: 0x6b3f34, KM: 0x9a5a48 }, dl: 0.9, lampy: 0,
  D: [[0, 7.1, 0, 10.1, 4, 'q', { r: 2.6, w: 3, k: [[4, 7]] }], [-11.9, 0, 3.2, 9.2, 3.3, 's', { r: 1.7, w: 2.9, k: [[-3, 6]] }]], T: [['N', 3.55, 4.25, 0, 4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (const x of [0.02, 7.08]) for (let i = 0; i < 9; i++) S.b.box(x + (x < 1 ? 1 : -1) * (i % 2 ? 0.1 : 0), F + 0.25 + i * 0.44, 0, i % 2 ? 0.55 : 0.42, 0.42, 0.14, 0xc99a68); S.b.rod([3.55, F + 5.4, -0.03], [3.55, F + 5.4, -0.1], 0.42, 0xd9b080, 16).rod([3.55, F + 5.4, -0.1], [3.55, F + 5.4, -0.12], 0.3, 0x33383a, 16); },
});
