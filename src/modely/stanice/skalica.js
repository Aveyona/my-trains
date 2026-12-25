// Skalica na Slovensku: žltá budova s hnedými nárožiami a červenými strechami: poschodová časť so štítmi a dlhé nízke krídlo.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const skalica = blok({
  nazov: 'Skalica na Slovensku', p: [172182151, 488496426], os: [0.59824, -0.80132], podlazia: 2,
  skryte: [[155.9, 54.8]],
  obrys: [[38.0, 9.8], [38.0, 10.6], [31.3, 10.6], [31.3, 10.0], [26.4, 10.0], [6.9, 10.0], [6.8, 7.2], [0.0, 7.2], [0.0, 0.7], [23.5, 0.7], [26.2, 0.7], [31.4, 0.7], [31.4, 0.0], [37.9, 0.0], [37.8, 0.6], [42.4, 0.6], [42.4, 9.9]],
st: { OM: 0xecc36a, SOK: 0x8a6a4a, vs: 0.9, RAM: 0xf2eee0, KR: 0xb0563c, LEM: 0x7a3f30 }, dl: 4,
  D: [[26.4, 42.4, 0.6, 10.6, 7.4, 's', { r: 3, k: [[30, 4], [39, 7]] }], [6.9, 26.4, 0.7, 10, 4.2, 's', { r: 2.9, k: [[16, 6]] }], [0, 6.9, 0.7, 7.2, 3.6, 's', { r: 2 }]],
  Q: [[31.4, 37.9, 'N', 7.6, 2.9], [31.4, 37.9, 'S', 7.6, 2.9]], T: [['V', 5.6, 5.1, 42.4, 3.8], ['N', 16, 3.85, 0.06, 4]],
  e: (S, { F }) => { for (const x of [26.4, 42.4]) for (const z of [0.6, 10.6]) for (let y = 0.9; y < 7.2; y += 0.7) S.b.box(x, F + y, z, 0.7, 0.42, 0.7, 0x9a6040); },
});
