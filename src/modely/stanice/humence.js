// Šajdíkove Humence: biela prízemná stanica s nízkou červenohnedou strechou, modrým názvom a plochou prístavbou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const humence = blok({
  nazov: 'Šajdíkove Humence', p: [172623292, 486598193], os: [0.99397, -0.10963], podlazia: 1,
  obrys: [[0.0, 7.0], [-0.0, -0.0], [31.9, 0.0], [31.9, 11.9], [11.8, 11.9], [11.8, 7.0]],
st: { OM: 0xeceae6, SOK: 0xa8a49a, vs: 0.4, RAM: 0x57443a, KR: 0x8a4a3e, LEM: 0x57302a, DR: 0x57382c, KM: 0x8a5a4c }, dl: 1.6,
  D: [[11.8, 31.9, 0, 11.9, 4, 's', { r: 2.3, pr: 0.7, w: 3.2, ow: [1.4, 1.4], k: [[17, 6]] }], [0, 11.9, 0, 7, 3.2, 'p', { w: 2.9, c: 0xc9c6bc }]], T: [['N', 22, 3.5, 0, 4.2], ['V', 6, 3.6, 31.9, 4.2]],
});
