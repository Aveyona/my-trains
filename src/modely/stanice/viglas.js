// Vígľaš: dlhá stará prízemná stanica s ošúchanou bielou omietkou, tmavou sedlovou strechou a kruhovým oknom v štíte.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const viglas = blok({
  nazov: 'Vígľaš', p: [192830342, 485542497], os: [-0.99014, -0.14008], podlazia: 1,
  obrys: [[-0.0, 0.0], [32.5, 0.0], [32.6, 11.5], [0.1, 11.5]],
st: { OM: 0xd6cfc0, SOK: 0x8a857a, vs: 1, RAM: 0x6b5a48, KR: 0x57463c, LEM: 0x3f322a, KM: 0x8a5a48 }, dl: 4.2,
  D: [[0, 32.5, 0, 11.5, 4.4, 's', { r: 3.2, w: 2.6, k: [[6, 5], [12, 6], [18, 5], [26, 6]] }]], T: [['Z', 5.75, 3.7, 0, 3], ['V', 5.75, 3.7, 32.5, 3]],
  e: (S, { F }) => { for (const x of [-0.05, 32.55]) S.b.rod([x, F + 5.8, 5.75], [x + (x < 0 ? -0.06 : 0.06), F + 5.8, 5.75], 0.45, 0x33383a, 14); for (const [x, y, w, h] of [[3.5, 1.5, 1.2, 0.9], [14.4, 3.7, 1.6, 0.5], [22.7, 1.4, 0.9, 0.8]]) S.b.box(x, F + y, -0.012, w, h, 0.02, 0xa88f78); },
});
