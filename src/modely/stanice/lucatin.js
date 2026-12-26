// Lučatín: biela prízemná stanica so svetlou hrdzavejúcou plechovou strechou a malými oknami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lucatin = blok({
  nazov: 'Lučatín', p: [193140224, 487815877], os: [-0.89182, 0.45239], podlazia: 1,
  obrys: [[-0.0, 0.0], [19.4, 0.0], [19.4, 8.4], [0.0, 8.4]],
st: { OM: 0xe4e8ee, SOK: 0xb0aeaa, vs: 0.4, RAM: 0xb5b5b2, KR: 0xc6bcb4, LEM: 0x96442f, DR: 0x6b3a2e, KM: 0x9a5444 }, dl: 4.8,
  D: [[0, 19.4, 0, 8.4, 4.1, 's', { r: 2, pe: 0.7, w: 3.4, ow: [1.1, 1], dv: 3 }]], T: [['N', 9.7, 3.05, 0, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { for (let i = 0; i < 26; i++) { const a = (i * 7.31) % 18.4, t = 0.12 + ((i * 3.7) % 10) / 13, z = -0.5 + t * 4.4, y = F + 4.1 + (z / 4.2) * 2 + 0.24; S.b.quad([a, y, z], [a + 0.9, y, z], [a + 0.9, y + 0.2, z + 0.42], [a, y + 0.2, z + 0.42], 0xa4593f); S.b.quad([a, y + 0.2, z + 0.42], [a + 0.9, y + 0.2, z + 0.42], [a + 0.9, y, z], [a, y, z], 0xa4593f); } },
});
