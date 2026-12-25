// Dobšiná: bielo-hnedá budova: murované prízemie, drevené poschodie a červenohnedá sedlová strecha.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dobsina = blok({
  nazov: 'Dobšiná', p: [203844501, 488132926], os: [-0.55729, -0.83032], podlazia: 2,
  skryte: [[108.5, 69.7]],
  obrys: [[27.2, 7.6], [14.8, 7.7], [14.7, 10.7], [9.0, 10.6], [9.0, 7.6], [0.0, 7.6], [-0.0, 0.0], [27.1, 0.0]],
st: { OM: 0xe9e6dc, SOK: 0xb5b0a4, vs: 0.6, RAM: 0x4a3028, KR: 0x9a5844, LEM: 0x4a2c24, KM: 0xe3ded2 }, dl: 4,
  D: [[0, 27.1, 0, 7.6, 6.8, 's', { r: 2.4, w: 2.8, cs: 0x5a3f38, k: [[8, 3], [18, 4.6]] }], [9, 14.7, 7.6, 10.6, 3.2, 'p']], T: [['V', 3.8, 2.6, 27.1, 4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const p = (d, k, a, c) => { const n = Math.round((c - a) / 0.3); S.na(d, k, (a + c) / 2, F + 5.05, 0.008, c - a + 0.06, 3.5, 0.016, 0x5f423a); for (let i = 0; i <= n; i++) S.na(d, k, a + (c - a) * i / n, F + 5.05, 0.02, 0.04, 3.5, 0.016, 0x47302a); }; p('N', 0, 0, 27.1); p('S', 7.6, 0, 27.1); p('Z', 0, 0, 7.6); p('V', 27.1, 0, 7.6); },
});
