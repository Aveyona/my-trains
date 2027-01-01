// Predný Choč, okolie štartoviska závesných rogál a padákov: vápencové skaly na okrajoch čistiny, tabuľa a lavičky pri hornom okraji.
// Čistinu, rozbeh ani pás letu na juh nemení: všetko stojí pri okrajoch čistiny alebo nad rozbehom. Podoba je podľa opisov a leteckej snímky, nie podľa konkrétnej fotografie.
import { stavebnica } from '../stanice/stavebnica.js';
import { spolu } from './film.js';
import { STRED } from '../../choc-udaje.js';
import { skupina } from './velky-choc.js';

const [LO, LA] = STRED, K = 111320 * Math.cos(LA * Math.PI / 180), bod = (v, j) => [Math.round((LO + v / K) * 1e7), Math.round((LA - j / 111250) * 1e7)], DREVO = 0x7a5c3c, TMAVE = 0x5e452c;
const PRE = { os: [1, 0], podlazia: 1, zem: 0, holy: 1, stred: [0, 0], dosah: 20, obrys: [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]], casti: [], naZemi: 1, nm: 1178 };
/** v = na východ, j = na juh od stredu čistiny v metroch */
const vec = (nazov, druh, v, j, stav) => ({ ...PRE, nazov, druh, p: bod(v, j), postav: (n, textMat) => { const S = stavebnica({ F: 0 }, textMat); stav(S.b); return spolu(S); } });
/** lavička z guľatiny, a = otočenie */
const lavicka = (b, a) => { const c = Math.cos(a), s = Math.sin(a), P = (i, k) => [i * c + k * s, -i * s + k * c]; for (const i of [-0.7, 0.7]) { const [x, z] = P(i, 0); b.rod([x, -1, z], [x, 0.42, z], 0.09, TMAVE, 8); } for (const k of [-0.13, 0.13]) { const [x0, z0] = P(-0.95, k), [x1, z1] = P(0.95, k); b.rod([x0, 0.47, z0], [x1, 0.47, z1], 0.075, DREVO, 8); } };
export const PREDNY_CHOC = [
  vec('Tabuľa štartoviska, Predný Choč', 'informačná tabuľa', -13, -14, (b) => { for (const x of [-0.75, 0.75]) b.rod([x, -1.2, 0], [x, 2.05, 0], 0.06, TMAVE, 8); b.box(0, 1.35, 0, 1.4, 0.95, 0.05, 0xe9e2c8).box(0, 1.35, 0.03, 1.2, 0.75, 0.01, 0x4a6a4a).box(0, 2.1, 0, 1.9, 0.06, 0.55, TMAVE); }),
  vec('Lavička pri tabuli, Predný Choč', 'lavička', -10.5, -22, (b) => lavicka(b, 0.25)), vec('Lavička nad rozbehom, Predný Choč', 'lavička', 12, -25, (b) => lavicka(b, -0.3)),
  // skaly len pri okrajoch čistiny a v lese za nimi, stred a pás na juh ostávajú voľné
  ...[[-23, 4, 0.9, 4], [-25, -9, 0.6, 3], [25, 1, 1.1, 5], [24, 17, 0.7, 3], [-19, 24, 0.8, 4], [9, -31, 0.5, 3], [-30, 15, 1.4, 4], [31, -8, 1.2, 4], [-16, -26, 0.4, 3], [20, -20, 0.45, 3], [-27, 33, 1.0, 4], [29, 30, 1.3, 5]].map(([v, j, r, n], i) => skupina('Skaly, Predný Choč', LA, LO, v, j, r, n, i * 23 + 900, 1178 - j * 0.45)),
];
