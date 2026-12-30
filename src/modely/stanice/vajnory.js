// Bratislava-Vajnory: biela poschodová budova s ružovými nárožiami, stredným štítom a červenohnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vajnory = blok({
  nazov: 'Bratislava-Vajnory', p: [172096887, 481956044], os: [-0.98430, 0.17648], podlazia: 2,
  obrys: [[-0.0, 12.6], [12.0, 12.6], [12.0, 13.7], [18.0, 13.6], [18.0, 19.4], [26.5, 19.4], [26.6, 0.0], [12.2, 0.0], [12.4, 2.1], [0.1, 2.1]],
st: { OM: 0xe9e4da, SOK: 0xb58a7c, vs: 1, RAM: 0x5f7a90, KR: 0x94584a, LEM: 0x57352c, DR: 0x5a463c, KM: 0xc9b0a4 }, dl: 7.6,
  D: [[0, 26.6, 0.8, 12.6, 7.2, 's', { r: 2.8, w: 2.9, k: [[6, 6], [20, 7]] }], [18, 26.6, 12.6, 19.4, 2.9, 'p']], Q: [[8, 18.6, 'N', 7.2, 3.2, 6, { m: 3 }]], T: [['N', 13.3, 4.4, 0.05, 6]],
  e: (S, { F }) => { S.b.box(13.3, F + 4, 0.78, 26.7, 0.2, 0.12, 0xb58a7c); for (const [x, z] of [[0, 0.8], [26.6, 0.8], [8, 0.05], [18.6, 0.05], [0, 12.6]]) for (let y = 1; y < 7; y += 0.7) S.b.box(x, F + y, z, 0.6, 0.42, 0.6, 0xb58a7c); },
});
