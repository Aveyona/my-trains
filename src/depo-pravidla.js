// Pravidlá stavania vlastného depa: rozmery objektov, čo sa kam zmestí a koľko to stojí. Server ich overuje znova (includes/pozemky.php).
// Objekt = { i: číslo (0 = ešte nekúpený), t: druh, x, z: stred v metroch od stredu pozemku, r: otočenie v stupňoch, c: zaplatená cena, v: vystavené vozidlá }.
import DRUHY from '../data/depo-objekty.json';
import POZ from '../assets/pozemky.json';

export { DRUHY };
export const POZEMKY = POZ.p, KROK = 0.5, KOLAJ = 49;
/** os prípojky z trate, metre od stredu pozemku (rovnako mytn_poz_os) */
export const os = (m) => m.os || 14;
export const VEL = { m: 'malý', s: 'stredný', v: 'veľký' }, RAD = { m: 0, s: 1, v: 2 };
/** najviac stavieb na pozemku (rovnako mytn_poz_strop) */
export const strop = (m, N) => Math.round(N.stavieb * { m: 1, s: 1.5, v: 2 }[m.v || 'm']);
/** zmestí sa druh stavby na pozemok tejto veľkosti? */
export const naVelkost = (d, m) => RAD[d.mv || 'm'] <= RAD[m.v || 'm'];
const zem = (o) => !!DRUHY[o.t].zem;
/** plot a prístupová cesta patria celému pozemku, neposúvajú sa a nič neprekrývajú */
export const cely = (t) => t === 'plot' || t === 'prijazd';
/** prístupová cesta v metroch pozemku: r = strana s bránou (ako plot), P = [miesto na kraji pozemku, miesto na skutočnej ceste]; null = cesta sem nevedie */
export function prijazd(m) {
  if (!m.pr) return null; const [r, lo, la] = m.pr, f = m.la / 1e7 * Math.PI / 180, x = (lo - m.lo) / 1e7 * (111412.88 * Math.cos(f) - 93.5 * Math.cos(3 * f)), z = -(la - m.la) / 1e7 * (111132.95 - 559.85 * Math.cos(2 * f)), a = m.u * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), k = Math.round(r / 90) % 4;
  return { r, P: [[[0, -m.h / 2], [m.w / 2, 0], [0, m.h / 2], [-m.w / 2, 0]][k], [x * c + z * s, -x * s + z * c]] };
}
/** autá, ktoré sa dajú odparkovať: [druh vozidla v src/vozidla.js, farba, názov]; ich počet je aj v MYTN_POZ_AUTA */
export const AUTA = [[0, 0xe9eaec, 'Biele osobné'], [5, 0x16181b, 'Čierny sedan'], [6, 0x1f3f7a, 'Modré SUV'], [1, 0xb9bdc2, 'Strieborné kombi'], [7, 0x9c1f1f, 'Červené mestské'], [8, 0x2f5f3f, 'Zelený pickup'], [2, 0xe9eaec, 'Biela dodávka'], [0, 0xc9b27a, 'Zlaté osobné']];
/** je pozemok v ponuke? staré pozemky bez prípojky sa už nepredávajú */
export const vPonuke = (p, N) => !p.star && !(N.bez || []).includes(p.m);
/** cena pozemku, z pozemkov sa nezarába */
export const cenaPoz = (p, N) => (p.nv ? Math.round(p.cena * N.pct / 100) : N.ceny[p.m] || 0);
export const pozemok = (id) => POZEMKY.find((p) => p.id === id) || null;
export const rohy = (o, okraj = 0) => { const d = DRUHY[o.t], a = o.r * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), l = d.l / 2 + okraj, w = d.w / 2 + okraj; return [[-l, -w], [l, -w], [l, w], [-l, w]].map(([x, z]) => [o.x + x * c - z * s, o.z + x * s + z * c]); };
export function kryje(A, B) {
  for (const P of [A, B]) for (let i = 0; i < 2; i++) {
    const x = P[i + 1][0] - P[i][0], z = P[i + 1][1] - P[i][1], l = Math.hypot(x, z), f = (q) => (q[0] * x + q[1] * z) / l, a = A.map(f), b = B.map(f);
    if (Math.max(...a) <= Math.min(...b) + 0.05 || Math.max(...b) <= Math.min(...a) + 0.05) return false;
  } return true;
}
/** točňa má pevné miesto: stred TOC_X metrov za vjazdom na osi prípojky, polomer mosta TOC_R (rovnako mytn_poz_tocna) */
export const TOC_X = 14, TOC_R = 11;
export const naTocnu = (o, m) => { o.x = m.sm > 0 ? TOC_X - m.w / 2 : m.w / 2 - TOC_X; o.z = os(m); o.r = 0; return o; };
/** stojí hala na osi prípojky? */
export const naOsi = (o, m) => o.t === 'hala' && !(o.r % 180) && Math.abs(o.z - os(m)) < 0.3;
/** koľko metrov vedie prípojka vnútri pozemku: až do haly na jej osi, inak pred prvú prekážku; 0 = bez prípojky alebo ešte bez haly. Rovnaké pravidlo je v mytn_poz_kolaj() */
export function kolajDnu(O, m) {
  if (!m.od || !O.some((o) => o.t === 'hala')) return 0; const OS = os(m); let l = m.w - 2; for (const o of O) {
    if (o.t === 'plot' || o.t === 'tocna' || zem(o)) continue; const q = rohy(o), Z = q.map((b) => b[1]), X = q.map((b) => (m.sm > 0 ? b[0] + m.w / 2 : m.w / 2 - b[0])); if (Math.min(...Z) >= OS + 2.2 || Math.max(...Z) <= OS - 2.2) continue; l = Math.min(l, naOsi(o, m) ? Math.max(...X) - 2.5 : Math.min(...X) - 2);
  } return Math.round(Math.max(2, l) * 10) / 10;
}
/** vedie prípojka až do haly? */
export const vHaleDepa = (O, m) => { const h = O.find((o) => o.t === 'hala'); return !!h && naOsi(h, m) && Math.abs(kolajDnu(O, m) - (m.sm > 0 ? h.x + m.w / 2 : m.w / 2 - h.x) - DRUHY.hala.l / 2 + 2.5) < 0.2; };
/** prečo objekt o nemôže stáť na pozemku m medzi ostatnými, '' = môže */
export function zle(o, O, m) {
  const d = DRUHY[o.t]; if (!naVelkost(d, m)) return `${d.n} sa zmestí len na ${d.mv === 'v' ? 'veľký pozemok' : 'stredný a veľký pozemok'}.`; if (o.t === 'prijazd' && !m.pr) return 'K tomuto pozemku sa cesta priviesť nedá, v okolí nie je vhodná.'; if (cely(o.t)) return ''; if (o.t === 'tocna') { if (!m.od) return 'Točňu možno postaviť len na pozemku s koľajou z trate.'; const p = naTocnu({}, m); if (Math.abs(p.x - o.x) > 0.01 || Math.abs(p.z - o.z) > 0.01 || o.r) return 'Točňa môže stáť len na koľaji hneď za vjazdom.'; } const q = rohy(o); if (q.some(([x, z]) => Math.abs(x) > m.w / 2 + 0.01 || Math.abs(z) > m.h / 2 + 0.01)) return DRUHY[o.t].n + ' je mimo pozemku.';
  if (d.h > 10 && !d.pas && q.some(([, z]) => z > m.h / 2 - 12)) return `${d.n} je príliš blízko pri trati, vysoké stavby stoja aspoň 12 metrov od nej.`;
  for (const s of O) if (s !== o && !cely(s.t) && zem(s) === zem(o) && kryje(q, rohy(s))) return `${DRUHY[o.t].n} a ${DRUHY[s.t].n} stoja cez seba.`; return '';
}
/** posunie objekt celý dovnútra pozemku */
export function dovnutra(o, m) { if (cely(o.t)) { o.x = o.z = 0; if (o.t === 'prijazd') o.r = m.pr ? m.pr[0] : 0; return o; } if (o.t === 'tocna') return naTocnu(o, m); const q = rohy(o), X = Math.max(...q.map((p) => Math.abs(p[0] - o.x))), Z = Math.max(...q.map((p) => Math.abs(p[1] - o.z))), h = (v, a) => Math.max(-a, Math.min(a, v)); o.x = h(o.x, Math.max(0, m.w / 2 - X)); o.z = h(o.z, Math.max(0, m.h / 2 - Z)); return o; }
/** prvé voľné miesto pre nový objekt alebo null; koľaj a budovy skúša najprv pozdĺž trate */
export function volne(t, O, m) {
  const o = { i: 0, t, x: 0, z: 0, r: 0 }; if (cely(t)) return zle(o, O, m) ? null : dovnutra(o, m); if (t === 'tocna') return zle(naTocnu(o, m), O, m) ? null : o; const d = DRUHY[t], X = [], Z = [], OS = os(m);
  for (let x = -m.w / 2 + d.l / 2; x <= m.w / 2 - d.l / 2 + 0.01; x += 1) X.push(Math.round(x * 2) / 2); for (let z = -m.h / 2 + d.w / 2; z <= m.h / 2 - d.w / 2 + 0.01; z += 1) Z.push(Math.round(z * 2) / 2); if (t === 'kolaj') Z.reverse(); // koľaj bližšie k trati
  if (t === 'hala' && m.od) for (let x = 24; x <= m.w - 13; x += 0.5) { o.x = m.sm > 0 ? x - m.w / 2 : m.w / 2 - x; o.z = OS; if (!zle(o, O, m) && vHaleDepa([...O, o], m)) return o; } // hala najprv na prípojku
  for (const [okraj, pruh] of [[1.5, m.od && !d.zem], [1.5, false], [0, false]]) for (const z of Z) for (const x of X) { o.x = x; o.z = z; if (pruh && z + d.w / 2 > OS - DRUHY.hala.w / 2 - 0.5) continue; /* pruh pre prípojku a halu ostane voľný */ if (okraj && (Math.abs(x) + d.l / 2 > m.w / 2 - okraj || Math.abs(z) + d.w / 2 > m.h / 2 - okraj)) continue; /* odstup od plota */ dovnutra(o, m); if (zle(o, O, m)) continue; if (!okraj || !O.some((s) => !cely(s.t) && zem(s) === !!d.zem && kryje(rohy(o, okraj), rohy(s)))) return o; } return null;
}
/** koľaj a hala sa pri ťahaní prichytia na spoločnú os a jeden na druhého */
export function prichyt(o, O, m = {}) {
  if (o.t !== 'kolaj' && o.t !== 'hala') return; if (m.od && o.t === 'hala' && !(o.r % 180) && Math.abs(o.z - os(m)) < 3) { o.z = os(m); return; } const k = o.t === 'hala' ? 'kolaj' : 'hala', a = o.r * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  for (const h of O) { if (h.t !== k || (h.r - o.r) % 180) continue; const dx = o.x - h.x, dz = o.z - h.z, l = dx * c + dz * s, w = -dx * s + dz * c, D = (DRUHY.hala.l + DRUHY.kolaj.l) / 2; if (Math.abs(w) > 2.5 || Math.abs(Math.abs(l) - D) > 3) continue; const L = Math.sign(l) * D; o.x = h.x + L * c; o.z = h.z + L * s; return; }
}
/** nove − stare v eurách: nové objekty za plnú cenu, zbúrané vrátia časť zaplatenej */
export const cena = (O, stare, nast) => { const mam = new Set(O.map((o) => o.i)); return O.reduce((a, o) => a + (o.i ? 0 : nast.c[o.t]), 0) - stare.reduce((a, o) => a + (mam.has(o.i) ? 0 : Math.round(o.c * nast.vykup / 100)), 0); };
