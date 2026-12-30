// Leopoldov: červená budova s bielymi rímsami: tri poschodové pavilóny s valbovými strechami a nízke spojovacie krídla.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const leopoldov = blok({
  nazov: 'Leopoldov', p: [177589463, 484413031], os: [0.10009, -0.99498], podlazia: 2,
  obrys: [[13.5, 16.2], [-0.0, 16.2], [0.0, 5.8], [25.0, 5.7], [25.0, 0.0], [83.8, 0.0], [83.9, 5.7], [97.6, 5.7], [97.5, 16.0], [84.2, 16.1], [84.1, 23.7], [72.2, 24.0], [72.2, 19.4], [54.6, 19.5], [54.7, 20.5], [48.2, 20.5], [43.0, 20.6], [42.9, 19.5], [25.5, 19.5], [25.5, 24.0], [13.6, 23.9]],
st: { OM: 0xa8443a, SOK: 0x7a6a60, vs: 1, RAM: 0xefe9da, KR: 0xb05a40, LEM: 0x7a3a2c }, dl: 3.5,
  D: [[13.5, 25.5, 5.7, 24, 11.3, 'v', { n: 2, r: 5 }], [72.2, 84.1, 5.7, 24, 11.3, 'v', { n: 2, r: 5 }], [42.9, 54.7, 0, 20.5, 8.4, 'v', { r: 3.6 }], [25.5, 42.9, 0, 19.4, 4.6, 's', { r: 2.8 }], [54.7, 72.2, 0, 19.4, 4.6, 's', { r: 2.8 }], [0, 13.5, 5.8, 16.2, 7.2, 'v', { r: 3.5, h1: 0 }], [84.1, 97.6, 5.7, 16, 7.1, 'v', { r: 3.7, h0: 0 }]],
  K: [[25, 84, -3.2, 0, 3.5, 'p', { c: 0x6a4a40, k: 4 }]], T: [['N', 48.8, 4.75, 0, 5], ['S', 48.8, 4.5, 20.5, 5]],
  e: (S, { F }) => { for (const [a, c, z0, z1, h] of [[13.5, 25.5, 5.7, 24, 8], [72.2, 84.1, 5.7, 24, 8], [42.9, 54.7, 0, 20.5, 8.4]]) for (const y of [4, h - 0.5]) S.b.box((a + c) / 2, F + y, (z0 + z1) / 2, c - a + 0.2, 0.22, z1 - z0 + 0.2, 0xefe9da); },
});
