// Ružomberok-Rybárpole: žltá stanica: poschodový stred so štítom ku koľajam a červenými okenicami, nízke krídla a veranda na žlto-červených stĺpikoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rybarpole = blok({
  nazov: 'Ružomberok-Rybárpole', p: [192816944, 490860825], os: [-0.89678, -0.44247], podlazia: 2,
  obrys: [[0.0, 0.7], [8.5, 0.7], [8.5, 0.0], [21.8, 0.0], [21.8, 0.7], [30.2, 0.7], [30.2, 16.8], [21.8, 16.8], [21.8, 20.3], [8.0, 20.3], [8.0, 16.8], [0.0, 16.9]],
st: { OM: 0xecd98e, SOK: 0x8a867c, vs: 0.8, RAM: 0xf0ede4, KR: 0x8a463a, LEM: 0x6b2f28, DR: 0x5a2f28 }, dl: 5.4,
  D: [[8.2, 21.8, 0, 20.3, 8.8, 'q', { r: 3.8, w: 2.6 }], [0, 8.2, 2.4, 16.8, 4, 'v', { r: 2.4, h1: 0 }], [21.8, 30.2, 2.4, 16.8, 4, 'v', { r: 2.4, h0: 0 }]],
  K: [[-0.4, 30.6, -3, 0, 3.2, 'p', { c: 0x8a463a, st: 0xc9a040, k: 3.4 }]], T: [['N', 15, 3.1, -3, 4.4, 'RYBÁRPOLE']],
  e: (S, { F }) => { for (const u of [9.87, 12.42, 14.98, 17.53, 20.08]) for (const s of [-1, 1]) S.b.box(u + s * 0.86, F + 5.4, -0.03, 0.5, 1.8, 0.08, 0xa8453a); },
});
