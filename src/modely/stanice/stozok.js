// Stožok: biela prízemná stanica zo 70. rokov s nízkou sedlovou strechou, dreveným štítom a širokými oknami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const stozok = blok({
  nazov: 'Stožok', p: [193580994, 485380895], os: [0.99361, 0.11291], podlazia: 1,
  obrys: [[0.0, -0.0], [44.9, -0.0], [44.9, 17.2], [0.0, 17.2]],
st: { OM: 0xe6e4dc, SOK: 0x57504a, RAM: 0x57463c, KR: 0x7a6656, LEM: 0x4a382c, DR: 0x4a3a30, KM: 0xb5a088 }, dl: 3.9,
  D: [[0, 44.9, 1.2, 17.2, 4, 's', { r: 2.6, pr: 1.6, pe: 1.1, w: 3.2, ow: [2, 1.4], cs: 0x6b4f3c, k: [[30, 11]] }]], T: [['Z', 9.2, 4.5, 0, 5, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
