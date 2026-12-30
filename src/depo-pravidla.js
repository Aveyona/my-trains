// Pravidlá stavania vlastného depa: rozmery objektov, čo sa kam zmestí a koľko to stojí. Server ich overuje znova (includes/pozemky.php).
// Objekt = { i: číslo (0 = ešte nekúpený), t: druh, x, z: stred v metroch od stredu pozemku, r: otočenie v stupňoch, c: zaplatená cena, v: vystavené vozidlá }.
import DRUHY from '../data/depo-objekty.json';
import POZ from '../assets/pozemky.json';

export { DRUHY };
export const POZEMKY = POZ.p, KROK = 0.5, KOLAJ = 49, OS = 14; // OS = os prípojky z trate, metre od stredu pozemku (rovnako MYTN_POZ_OS)
/** je pozemok v ponuke? staré pozemky bez prípojky sa už nepredávajú */
export const vPonuke = (p, N) => !p.star && !(N.bez || []).includes(p.m);
/** cena pozemku a denný príjem z kancelárie na ňom: počíta sa zo zaplatenej ceny, aj po bezplatnom presune, najmenej 500 € (rovnako mytn_poz_denne()) */
export const cenaPoz = (p, N) => N.ceny[p.m] || 0, denne = (p, N, plat = cenaPoz(p, N)) => (N.promile > 0 ? Math.max(500, Math.round(plat * N.promile / 1000)) : 0);
export const pozemok = (id) => POZEMKY.find((p) => p.id === id) || null;
export const rohy = (o, okraj = 0) => { const d = DRUHY[o.t], a = o.r * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), l = d.l / 2 + okraj, w = d.w / 2 + okraj; return [[-l, -w], [l, -w], [l, w], [-l, w]].map(([x, z]) => [o.x + x * c - z * s, o.z + x * s + z * c]); };
export function kryje(A, B) {
  for (const P of [A, B]) for (let i = 0; i < 2; i++) {
    const x = P[i + 1][0] - P[i][0], z = P[i + 1][1] - P[i][1], l = Math.hypot(x, z), f = (q) => (q[0] * x + q[1] * z) / l, a = A.map(f), b = B.map(f);
    if (Math.max(...a) <= Math.min(...b) + 0.05 || Math.max(...b) <= Math.min(...a) + 0.05) return false;
  } return true;
}
/** stojí hala na osi prípojky? */
export const naOsi = (o) => o.t === 'hala' && !(o.r % 180) && Math.abs(o.z - OS) < 0.3;
/** koľko metrov vedie prípojka vnútri pozemku: až do haly na jej osi, inak pred prvú prekážku; 0 = bez prípojky alebo ešte bez haly. Rovnaké pravidlo je v mytn_poz_kolaj() */
export function kolajDnu(O, m) {
  if (!m.od || !O.some((o) => o.t === 'hala')) return 0; let l = m.w - 2; for (const o of O) {
    if (o.t === 'plot' || o.t === 'plocha') continue; const q = rohy(o), Z = q.map((b) => b[1]), X = q.map((b) => (m.sm > 0 ? b[0] + m.w / 2 : m.w / 2 - b[0])); if (Math.min(...Z) >= OS + 2.2 || Math.max(...Z) <= OS - 2.2) continue; l = Math.min(l, naOsi(o) ? Math.max(...X) - 2.5 : Math.min(...X) - 2);
  } return Math.round(Math.max(2, l) * 10) / 10;
}
/** vedie prípojka až do haly? */
export const vHaleDepa = (O, m) => { const h = O.find((o) => o.t === 'hala'); return !!h && naOsi(h) && Math.abs(kolajDnu(O, m) - (m.sm > 0 ? h.x + m.w / 2 : m.w / 2 - h.x) - DRUHY.hala.l / 2 + 2.5) < 0.2; };
/** prečo objekt o nemôže stáť na pozemku m medzi ostatnými, '' = môže */
export function zle(o, O, m) {
  if (o.t === 'plot') return ''; const q = rohy(o); if (q.some(([x, z]) => Math.abs(x) > m.w / 2 + 0.01 || Math.abs(z) > m.h / 2 + 0.01)) return DRUHY[o.t].n + ' je mimo pozemku.';
  for (const s of O) if (s !== o && s.t !== 'plot' && (s.t === 'plocha') === (o.t === 'plocha') && kryje(q, rohy(s))) return `${DRUHY[o.t].n} a ${DRUHY[s.t].n} stoja cez seba.`; return '';
}
/** posunie objekt celý dovnútra pozemku */
export function dovnutra(o, m) { if (o.t === 'plot') { o.x = o.z = 0; return o; } const q = rohy(o), X = Math.max(...q.map((p) => Math.abs(p[0] - o.x))), Z = Math.max(...q.map((p) => Math.abs(p[1] - o.z))), h = (v, a) => Math.max(-a, Math.min(a, v)); o.x = h(o.x, Math.max(0, m.w / 2 - X)); o.z = h(o.z, Math.max(0, m.h / 2 - Z)); return o; }
/** prvé voľné miesto pre nový objekt alebo null; koľaj a budovy skúša najprv pozdĺž trate */
export function volne(t, O, m) {
  const o = { i: 0, t, x: 0, z: 0, r: 0 }; if (t === 'plot') return o; const d = DRUHY[t], X = [], Z = [];
  for (let x = -m.w / 2 + d.l / 2; x <= m.w / 2 - d.l / 2 + 0.01; x += 1) X.push(Math.round(x * 2) / 2); for (let z = -m.h / 2 + d.w / 2; z <= m.h / 2 - d.w / 2 + 0.01; z += 1) Z.push(Math.round(z * 2) / 2); if (t === 'kolaj') Z.reverse(); // koľaj bližšie k trati
  if (t === 'hala' && m.od) for (let x = 24; x <= m.w - 13; x += 0.5) { o.x = m.sm > 0 ? x - m.w / 2 : m.w / 2 - x; o.z = OS; if (!zle(o, O, m) && vHaleDepa([...O, o], m)) return o; } // hala najprv na prípojku
  for (const [okraj, pruh] of [[1.5, m.od && t !== 'plocha'], [1.5, false], [0, false]]) for (const z of Z) for (const x of X) { o.x = x; o.z = z; if (pruh && z + d.w / 2 > OS - DRUHY.hala.w / 2 - 0.5) continue; /* pruh pre prípojku a halu ostane voľný */ if (okraj && (Math.abs(x) + d.l / 2 > m.w / 2 - okraj || Math.abs(z) + d.w / 2 > m.h / 2 - okraj)) continue; /* odstup od plota */ dovnutra(o, m); if (zle(o, O, m)) continue; if (!okraj || !O.some((s) => s.t !== 'plot' && (s.t === 'plocha') === (t === 'plocha') && kryje(rohy(o, okraj), rohy(s)))) return o; } return null;
}
/** koľaj a hala sa pri ťahaní prichytia na spoločnú os a jeden na druhého */
export function prichyt(o, O, m = {}) {
  if (o.t !== 'kolaj' && o.t !== 'hala') return; if (m.od && o.t === 'hala' && !(o.r % 180) && Math.abs(o.z - OS) < 3) { o.z = OS; return; } const k = o.t === 'hala' ? 'kolaj' : 'hala', a = o.r * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  for (const h of O) { if (h.t !== k || (h.r - o.r) % 180) continue; const dx = o.x - h.x, dz = o.z - h.z, l = dx * c + dz * s, w = -dx * s + dz * c, D = (DRUHY.hala.l + DRUHY.kolaj.l) / 2; if (Math.abs(w) > 2.5 || Math.abs(Math.abs(l) - D) > 3) continue; const L = Math.sign(l) * D; o.x = h.x + L * c; o.z = h.z + L * s; return; }
}
/** nove − stare v eurách: nové objekty za plnú cenu, zbúrané vrátia časť zaplatenej */
export const cena = (O, stare, nast) => { const mam = new Set(O.map((o) => o.i)); return O.reduce((a, o) => a + (o.i ? 0 : nast.c[o.t]), 0) - stare.reduce((a, o) => a + (mam.has(o.i) ? 0 : Math.round(o.c * nast.vykup / 100)), 0); };
