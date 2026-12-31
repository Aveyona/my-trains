// Poklep vozmajstra kladivkom na dlhej rúčke. Koleso pri odbrzdenom vlaku dozvučí ako zvon, pritlačený klátik ho umlčí na krátky tón.
// Klátik je liatinový: pri zabrzdení tupo klepne, pri odbrzdení visí voľne a zahrká na závese.
// Tóny kolesa sú podľa meraní (dobré koleso Ø 838 mm: 450, 1 090, 1 900 až 2 000, 2 380 Hz, prasknuté znie krátko; správa FRA o akustickej skúške kolies),
// náraz kladivka podľa nahrávky úderu do železného venca kolesa (freesound 219627, CC0). Doznievanie pod vozňom a zvuk klátika sú odhad.
import { spolu, r, DR, DOSAH } from './hlasy-zvierat.js';

const SR = 22050, R = Math.random, T2 = 6.283185;
/** vlastné tóny kolesa: [Hz, sila, útlm voľného kolesa za s, útlm s pritlačeným klátikom]; dvojice tesne pri sebe sa chvejú ako na skutočnom kolese */
const KOLESO = [[449, 0.4, 2.6, 26], [1087, 0.75, 2.2, 24], [1096, 0.35, 2.3, 24], [1897, 0.8, 3, 30], [1912, 0.5, 3.2, 30], [2386, 0.45, 5, 36], [2945, 0.9, 6, 40], [4180, 0.85, 11, 48], [6950, 0.55, 24, 70]];
/** liatinový klátik a jeho záves: krátke, nesúladné tóny */
const KLATIK = [[265, 0.8, 42], [610, 1, 52], [1130, 0.7, 60], [1740, 0.45, 75], [2830, 0.35, 95], [4400, 0.2, 130]];
const tony = (d, L, m) => { const n = d * SR | 0, y = new Float32Array(n), Q = L.map(([f, a, u]) => [T2 * f * m / SR, a * r(0.6, 1.25), u, R() * 0.6]); for (let i = 0; i < n; i++) { const t = i / SR; let s = 0; for (const [w, a, u, f] of Q) s += Math.sin(w * i + f) * a * Math.exp(-t * u); y[i] = s * Math.min(1, i / 9) * Math.min(1, (n - i) / 400); } return y; };
/** dotyk ocele s oceľou: veľmi krátky ostrý šum */
const dotyk = (a, u = 900) => { const y = new Float32Array(SR * 0.02 | 0); let p = 0; for (let i = 0; i < y.length; i++) { const x = R() * 2 - 1; y[i] = (x - p * 0.6) * a * Math.exp(-i / SR * u); p = x; } return y; };
const koleso = (d, k) => { const m = r(0.955, 1.045); return spolu([[0, dotyk(1.6)], [0, tony(d, KOLESO.map((q) => [q[0], q[1], q[k]]), m)], [0, tony(0.12, [[310, 0.7, 45]], m)]]); };
const klatik = (a = 1) => { const m = r(0.9, 1.1); return spolu([[0, dotyk(1.4 * a, 700)], [0, tony(0.2, KLATIK, m), a]]); };

/** dutina: krátky hlboký tón a tichý zvuk steny; prasknuté koleso: krátky tón a drnčanie trhliny */
const duto = () => spolu([[0, dotyk(0.7, 500)], [0, tony(0.45, [[118, 1, 13], [187, 0.8, 16], [305, 0.45, 24], [520, 0.2, 40]], r(0.95, 1.05))]]);
const drnci = () => { const L = [[0, koleso(0.4, 3), 1]]; for (let i = 0; i < 11; i++) L.push([0.03 + i * r(0.017, 0.024), dotyk(1.1 * 0.8 ** i, 1500), 0.8]); return spolu(L); };

Object.assign(DR, {
  duto, drnci,
  kladivko: () => koleso(1.7, 2), kladivkoB: () => koleso(0.35, 3), klatikB: () => klatik(),
  klatikV: () => { const L = [[0, klatik(), 1]]; let t = 0, k = 0.5; for (let i = 0, n = 3 + R() * 3 | 0; i < n; i++) { t += r(0.035, 0.075) * (1 - i * 0.1); L.push([t, klatik(), k * r(0.7, 1.1)]); k *= 0.62; } return spolu(L); },
});
/** dosah v metroch a sila */
Object.assign(DOSAH, { duto: [70, 0.24, 0], drnci: [80, 0.18, 0], kladivko: [110, 0.2, 0], kladivkoB: [80, 0.17, 0], klatikB: [70, 0.17, 0], klatikV: [80, 0.17, 0] });
/** čím klepol: co = 'koleso' alebo 'klatik', brzdi = brzda vozňa drží (tlak vo valci) → názov zvuku */
export const poklep = (co, brzdi) => (/^(duto|drnci|klatikV)$/.test(co) ? co : co === 'klatik' ? (brzdi ? 'klatikB' : 'klatikV') : brzdi ? 'kladivkoB' : 'kladivko');
