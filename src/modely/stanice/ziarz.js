// Žiar nad Hronom zastávka: krémová zastávka s plochými strechami: vyššia kocka a nižšia bočná časť.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ziarz = blok({
  nazov: 'Žiar nad Hronom zastávka', p: [188514028, 485686466], os: [0.79138, -0.61133], podlazia: 1,
  obrys: [[0.0, 0.1], [9.7, -0.0], [9.6, 3.1], [9.6, 11.6], [0.1, 11.6]],
st: { OM: 0xe6dfc6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0xb5ae98, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 9.6, 0, 11.6, 4.4, 'p', { w: 2.9, ow: [1.4, 1.3], lh: 0.35, dv: 2 }]], T: [['N', 4.8, 3.75, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
