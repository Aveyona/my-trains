// Šurany: biela poschodová budova, nízka hala s drevenou strechou a prístreškom a vodárenská veža.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const surany = blok({
  nazov: 'Šurany', p: [181729622, 480849012], os: [-0.09694, -0.99529], podlazia: 3,
  skryte: [[5.6, 0.3], [21.5, 16.7]],
  obrys: [[-0.0, 15.4], [0.1, 2.8], [19.8, 2.9], [30.2, 2.9], [30.2, 0.0], [54.2, 0.0], [54.2, 13.6], [53.5, 25.0], [38.7, 24.8], [39.1, 13.9], [30.3, 14.2], [30.4, 16.0], [24.7, 15.7], [20.8, 15.6], [17.3, 15.6]],
st: { OM: 0xecebe4, SOK: 0x7a7266, vs: 1, RAM: 0x5a4a42, KR: 0x5f463c }, dl: 2.6,
  D: [[30.2, 54.2, 0, 13.6, 10.8, 's', { r: 2.4, w: 2.6, ow: [1.1, 1.5], k: [[42, 7]] }], [38.9, 53.6, 13.6, 24.9, 4.2, 'p'], [0, 30.2, 2.9, 15.5, 4.6, 's', { r: 3.6, w: 3, ow: [2, 2] }]],
  K: [[0.2, 30.2, -2, 2.9, 3.4, 'p', { c: 0x5a463c, dy: 1 }]], T: [['Z', 9.2, 5.4, 0, 4], ['N', 42, 8.2, 0, 4]],
  e: (S, { F }) => { const x = 59.5, z = 6.1; S.b.rod([x, F - 1, z], [x, F + 13, z], 2.2, 0xcfc9ba, 12).rod([x, F + 13, z], [x, F + 14.4, z], 3.6, 0xb5afa0, 14).rod([x, F + 14.4, z], [x, F + 19, z], 3.9, 0xdcd7c9, 16).rod([x, F + 19, z], [x, F + 19.6, z], 4.2, 0x6b5a4e, 16); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; S.b.box(x + Math.cos(a) * 3.9, F + 17, z + Math.sin(a) * 3.9, 0.3, 1.2, 0.3, 0x33383a); } },
});
