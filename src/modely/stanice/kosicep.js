// Košice predmestie: krémovoružová zastávka s hnedou valbovou strechou, tmavočerveným soklom a oblúkovým podstienkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kosicep = blok({
  nazov: 'Košice predmestie', p: [212659972, 487085454], os: [0.23235, 0.97263], podlazia: 1,
  skryte: [[-112.7, -188.1], [-162.4, 122.8], [-174.1, 161.5], [-94.4, -104.8], [-122.5, -187.1], [-137.7, -261.9], [-136.0, -251.9], [-159.1, -247.9], [-187.2, -243.1], [-212.8, -238.8]],
  obrys: [[0.0, 8.1], [0.4, 0.0], [2.7, 0.0], [16.2, 0.0], [16.2, 1.6], [20.9, 1.7], [20.9, 7.4], [22.6, 7.3], [22.6, 9.4], [20.9, 9.5], [20.8, 13.9], [10.1, 13.9], [10.1, 8.3]],
st: { OM: 0xead2b0, SOK: 0x7a3a34, vs: 0.9, RAM: 0x57302a, KR: 0x7a5648, LEM: 0x57342a, DR: 0x57302a, KM: 0xa05444 }, dl: 3.2,
  D: [[0.2, 16.2, 2.4, 8.2, 3.9, 'v', { r: 2.6, h1: 0, w: 2.9, k: [[7, 5]] }], [16.2, 20.9, 1.7, 8.2, 3.9, 'p', { w: 2.4 }], [10.1, 20.9, 8.2, 13.9, 3.9, 'v', { r: 2.4, w: 2.8, k: [[17, 11]] }], [0.2, 3, 0.1, 2.5, 3.8, 'p', { w: 1.6, dv: 0 }]], T: [['N', 18.5, 3.3, 1.7, 4, 'KOŠICE PREDMESTIE']],
  e: (S, { F }) => { S.b.box(9.6, F + 3.6, 0.3, 13.2, 0.6, 0.5, 0xead2b0).box(8.2, F + 4, 1.2, 16.2, 0.2, 2.6, 0x7a5648); for (let i = 0; i <= 4; i++) { const x = 3.2 + i * 3.2; S.b.box(x, F + 1.7, 0.3, 0.42, 3.4, 0.42, 0x7a3a34); if (i < 4) { let p = null; for (let k = 0; k <= 8; k++) { const a = Math.PI * k / 8, q = [x + 1.6 + Math.cos(a) * 1.4, F + 2.5 + Math.sin(a) * 0.85, 0.3]; if (p) S.b.rod(p, q, 0.14, 0xead2b0, 5); p = q; } } } },
});
