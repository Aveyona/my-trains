// Bohdanovce: sivá stanica s valbovou strechou, hnedým lemom a troma komínmi.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const bohdanovce = blok({
  nazov: 'Bohdanovce', p: [214014237, 486515887], os: [0.93228, -0.36174], podlazia: 1,
  obrys: [[0, 0], [16, 0], [16, 9], [0, 9]],
st: { OM: 0xbab5aa, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a6a62, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 16, 0, 9, 3.8, 'v', { r: 2.6, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[4.0, 5.0], [8.0, 5.0], [12.0, 5.0]] }]],  T: [['N', 10.1, 3.15, 0, 2.0, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
