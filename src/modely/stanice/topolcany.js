// Topoľčany: dlhá poschodová budova z tehlových polí v bielom betónovom ráme, k mestu vystupuje hala so štítom a názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const topolcany = blok({
  nazov: 'Topoľčany', p: [181694196, 485622651], os: [0.58997, -0.80743], podlazia: 2,
  obrys: [[61.8, 0.0], [50.9, 0.0], [39.4, 0.0], [0.1, 0.0], [-0.0, 22.2], [15.6, 22.2], [15.6, 28.4], [33.8, 28.4], [39.4, 28.3], [52.2, 28.3], [52.1, 22.7], [52.1, 22.2], [61.7, 22.2]],
st: { OM: 0xa8503f, SOK: 0x8f897d, RAM: 0xe9e7df, KR: 0x5a4038, LEM: 0x4a3a34 }, dl: 2,
  D: [[0.1, 61.8, 0.6, 22.2, 7.6, 's', { r: 3, w: 3.4, ow: [1.9, 1.8] }], [15.6, 52.2, 22.2, 28.4, 8.2, 'p', { sk: 'S', w: 3, bez: 'ZV', c: 0xe3e0d6, lem: 0xe3e0d6 }]],
  T: [['Z', 11.4, 8.6, 0.1, 7], ['V', 11.4, 8.6, 61.8, 7], ['S', 33.9, 7.9, 28.4, 8]], K: [[4, 58, -1.7, 0.6, 3.7, 'k', { l: 0xe3e0d6, st: 0xe3e0d6, zs: -1.3, k: 6, r: 0.18, rs: 0.18 }]],
  e: (S, { F }) => { for (let i = 0; i <= 18; i++) S.b.box(0.5 + i * 3.38, F + 3.8, 0.45, 0.4, 7.6, 0.36, 0xe3e0d6); for (const y of [4.1, 7.4]) S.b.box(31, F + y, 0.46, 61.8, 0.5, 0.3, 0xe3e0d6); S.stit([[14.6, F + 8.5, 28.3], [53.2, F + 8.5, 28.3], [33.9, F + 12.2, 28.3]], 0xa8503f); S.sedlo(1, 22, 28.2, 14.6, 53.2, F + 8.5, F + 12.2, { c: 0x5a4038, st0: 0, st1: 0 }); },
});
