// Bolešov: sivobiela prízemná stanica so širokým štítom ku koľajam a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bolesov = blok({
  nazov: 'Bolešov', p: [181542008, 489911383], os: [0.78176, -0.62358], podlazia: 1,
  obrys: [[11.9, 12.1], [0.0, 12.1], [-0.0, -0.0], [11.9, 0.0]],
st: { OM: 0xdedacf, SOK: 0x8f8a7e, vs: 0.7, RAM: 0x9aa0a4, KR: 0x8a8274, LEM: 0x57483c, KM: 0x9a5444 }, dl: 4.4,
  D: [[0, 11.9, 0, 12.1, 4.2, 'q', { r: 3.8, w: 3.4, k: [[8, 6]] }]], T: [['N', 5.95, 4.9, 0, 4]], e: (S, { F }) => { S.b.rod([5.95, F + 6.4, -0.02], [5.95, F + 6.4, -0.12], 0.45, 0x33383a, 14); },
});
