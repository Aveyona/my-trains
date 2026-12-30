// Vlaky z cestovného poriadku a hráči na spoločných koľajach: kade a kedy pôjde vlak, ktorý už vyšiel, a na čo majú čakať vlaky, ktoré ešte stoja v stanici.
import { casJazdy } from '../../src/grafikon.js';
import { smeryKolaji } from '../../src/obchadzka.js';
import { StojAi } from '../../src/stoj-ai.js';

const BRZDA = 15000, ODSTUP = 60, NAJDLHSIE = 9e5, VYJDE = 10000, DOZADU = 250, RYCHLOST = 14;
export class VlakyNaTrati {
  /** G = Grafikon, X = trate.json, Q = zastavenia.json alebo null */
  constructor(G, X, Q = null) {
    this.G = G; this.sto = new StojAi(Q, X); this.X = X; this.len = new Map(); this.usek = new Map(); this.t = 0; this.I = null; this.smer = smeryKolaji(X); this.ob = new Map();
    X.u.forEach((u, j) => { // hrana -> koľajový úsek, v ktorom leží, a smer voči nemu
      if (!u) return; const H = this.hrany(u), a = u[0] / 1e4, z = H[H.length - 1], R = X.r[j] || [], A = H[0][1] > 0 ? a * H[0][2] : (1 - a) * H[0][2], B = H.reduce((s, q) => s + q[2], 0) - (z[1] > 0 ? 1 - u[1] / 1e4 : u[1] / 1e4) * z[2]; let x = 0;
      for (const [e, d, l] of H) { this.len.set(e, l); const f = ((Math.max(A, x) + Math.min(B, x + l)) / 2 - A) / Math.max(1, B - A) * 1000; x += l; if (this.usek.has(e) || f < 0 || f > 1000) continue; for (let q = 0; q < R.length; q += 3) if (f >= R[q + 1] - 1 && f <= R[q + 2] + 1) { this.usek.set(e, [R[q] >> 1, (R[q] & 1 ? -1 : 1) * d]); break; } }
    });
  }
  hrany(u) { const H = []; for (let k = 2; k < u.length; k += 2) H.push([u[k] >> 1, u[k] & 1 ? -1 : 1, u[k + 1]]); return H; }
  dlzka(e) { return this.len.get(e) || 250; }
  /** cesta vlakov, ktoré vyšli alebo práve vychádzajú, po najbližšiu stanicu: E = hrana a smer -> kto a kedy, K = koniec hrany -> kam pokračuje */
  index(now = Date.now()) {
    if (this.I && now - this.t < 1000) return this.I; this.t = now; const E = new Map(), K = new Map(), S = new Map(), daj = (M, k, q) => { const l = M.get(k); if (l) l.push(q); else M.set(k, [q]); };
    for (const T of this.G.V) {
      if (this.G.ziv.has(T.id) || (T.hav && T.hav.cas <= now) || !T.S) continue; const C = T.S, n = C.length - 1; if (now < C[0].od - VYJDE || now > C[n].pr) continue; let i = 0; while (i < n && now >= C[i].od) i++; if (i === 0 || now >= C[i].pr) { if (i >= n || C[i].od - now > VYJDE) continue; i++; }
      const j = (this.X.t[T.id % 10000] || [])[i - 1], u = this.X.u[j], od = C[i - 1].od, pr = C[i].pr; if (!u || pr > 8e15) continue; const H = this.hrany(u), L = H.reduce((s, q) => s + q[2], 0), z = H[H.length - 1], A = H[0][1] > 0 ? u[0] / 1e4 * H[0][2] : (1 - u[0] / 1e4) * H[0][2], B = L - (z[1] > 0 ? 1 - u[1] / 1e4 : u[1] / 1e4) * z[2], kde = Math.max(0, Math.min(1, (now - od) / (pr - od))) * (B - A) + A, cas = (x) => od + (x - A) / Math.max(1, B - A) * (pr - od);
      const ob = this.ob.get(T.id), mimo = ob ? new Set(ob.r.povodne.map((q) => q[0])) : null; let x = 0; const moje = new Set(); H.forEach(([e, d, l], q) => { const a = x, b = x + l; x = b; if (b < kde - DOZADU) return; if (mimo && mimo.has(e)) { if (!mimo.pridane) { mimo.pridane = 1; for (const [f, s] of ob.r.nove) { daj(E, f * 2 + (s > 0 ? 1 : 0), { id: T.id, cislo: T.cislo, a: cas(a), b: cas(a + ob.r.Lo + DOZADU) }); moje.add(f * 2 + (s > 0 ? 1 : 0)); } } return; } const o = { id: T.id, cislo: T.cislo, a: cas(a), b: cas(b + DOZADU) }; daj(E, e * 2 + (d > 0 ? 1 : 0), o); moje.add(e * 2 + (d > 0 ? 1 : 0)); if (q) { const [e0, d0] = H[q - 1]; daj(K, e0 * 2 + (d0 > 0 ? 1 : 0), { ...o, c: e }); daj(K, e * 2 + (d > 0 ? 0 : 1), { ...o, c: e0 }); } }); S.set(T.id, moje);
    } return (this.I = { E, K, S });
  }
  // ---------------------------------------------------------------- vlaky, ktoré sú už na trati
  /** úsek medzi zastávkami, na ktorom vlak práve je: hrany, stred vlaku x v metroch, začiatok A a koniec B jazdy */
  naUseku(T, now) {
    if (this.G.ziv.has(T.id) || (T.hav && T.hav.cas <= now) || !T.S) return null; const C = T.S, n = C.length - 1; if (now < C[0].od || now > C[n].pr) return null; let i = 0; while (i < n && now >= C[i].od) i++; if (!i || now >= C[i].pr || C[i].pr > 8e15) return null; const u = this.X.u[(this.X.t[T.id % 10000] || [])[i - 1]], p = this.G.poloha(T, now); if (!u || !p || p.stoji) return null;
    const H = this.hrany(u), L = H.reduce((s, q) => s + q[2], 0), z = H[H.length - 1], A = H[0][1] > 0 ? u[0] / 1e4 * H[0][2] : (1 - u[0] / 1e4) * H[0][2], B = L - (z[1] > 0 ? 1 - u[1] / 1e4 : u[1] / 1e4) * z[2]; return { T, i: i - 1, kl: T.id * 128 + i - 1, H, A, B, x: A + (B - A) * p.f, v: p.v, pol: /^(Pn|Sl)/.test(T.cislo) ? 200 : 110 };
  }
  /** kedy (v čase jazdy bez státia) bude stred vlaku na mieste x */
  kedy(P, x) { const C = P.T.S, dl = C[P.i + 1].pr - C[P.i].od - (C[P.i].z || []).reduce((a, q) => a + q[1], 0) - (C[P.i].stoj ? C[P.i].stoj.w : 0), F = { od: 0, st: C[P.i].st }, G = { pr: dl, st: C[P.i + 1].st }, c = Math.max(0, Math.min(1, (x - P.A) / Math.max(1, P.B - P.A))); let a = 0, b = dl; for (let n = 0; n < 22; n++) { const m = (a + b) / 2, q = this.G.poloha({ id: P.T.id, Z: [], S: [F, G] }, m); if (q && !q.stoji && q.f < c) a = m; else b = m; } return a; }
  /** najbližší hráč alebo zdržaný vlak pred vlakom P: vzdialenosť od jeho čela; O = [{ E: hrana -> [od, do, smer], v, hrac }] */
  predVlakom(P, O) {
    const ob = this.ob.get(P.T.id), mimo = ob && ob.r.vyp ? new Set(ob.r.povodne.map((q) => q[0])) : null; let b = null; for (const o of O) { if (o.id === P.T.id) continue; let x = 0; for (const [e, d, l] of P.H) { const r = mimo && mimo.has(e) ? null /* výpravca vlak poslal po inej koľaji */ : o.E.get(e); if (r) { const a = x + (d > 0 ? Math.min(r[0], l) : l - Math.min(r[1], l)), z = x + (d > 0 ? Math.min(r[1], l) : l - Math.min(r[0], l)); if (z > P.x) { const oproti = r[2] === -d; if (!(oproti && this.smer.get(e) === d) && (!b || a < b.x)) b = { x: a, gap: a - P.x - P.pol, oproti, v: o.v, o }; break; } } x += l; } } return b;
  }
  /** hráči ako prekážky: hrany pod vlakom s presným začiatkom a koncom */
  prekazky(H) { return H.filter((h) => h.stoji < NAJDLHSIE).map((h) => { const E = new Map(); h.z.slice(0, h.zn).forEach(([e, s], i, Z) => { let a = 0, b = this.dlzka(e); for (const [q, x, von] of [[h.p.e, h.p.s, 1], [h.p.te, h.p.ts, 1]]) if (von && q === e && Z.length > 1 && x > 0) { const kon = i === 0 ? 1 : i === Z.length - 1 ? -1 : 0; if (kon) { if (kon * s > 0) a = Math.max(a, x - 8); else b = Math.min(b, x + 8); } } if (Z.length === 1 && h.p.te === e) { a = Math.min(h.p.s, h.p.ts) - 8; b = Math.max(h.p.s, h.p.ts) + 8; } E.set(e, [Math.max(0, a), Math.max(0, b), s]); }); return { id: -h.id, E, v: Math.abs(h.v), hrac: 1 }; }); }
  /** zastaví vlaky pred hráčmi a pustí ich, keď je pred nimi voľno; vráti, či sa niečo zmenilo */
  zdrz(H, now = Date.now()) {
    const Z = this.G.zdr; if (!H.length && !Z.size) return false; let zm = false; const O = this.prekazky(H), hotove = new Set(), L = []; for (const T of this.G.V) { const P = this.naUseku(T, now); if (P) L.push(P); } for (const k of Z.keys()) { const T = this.G.M.get(Math.floor(k / 128)); if (!T || !T.S || !T.S[k % 128 + 1] || T.S[k % 128 + 1].pr < now - 6e5) Z.delete(k); }
    for (let kolo = 0; kolo < 3; kolo++) for (const P of L) {
      if (hotove.has(P.kl)) continue; const od = P.T.S[P.i].od, D = Z.get(P.kl) || [], z = D[D.length - 1], q = this.predVlakom(P, O), dt = now - od, pred = D.slice(0, -1).reduce((a, w) => a + w.w, 0);
      if (z && z.on) { const e = dt - pred - (z.f - Math.min(BRZDA, z.f)); hotove.add(P.kl); O.push(this.akoPrekazka(P)); if (q && q.gap < 700 && now - z.on < NAJDLHSIE) { if (z.w - e < 12000) { z.w = e + 25000; zm = true; } } else { z.w = Math.max(2 * BRZDA, e); z.on = 0; z.kon = now; zm = true; } continue; }
      if (!q || q.gap > 2500 || (!q.oproti && q.v > 5 && q.v > P.v * 0.6 && q.gap > 150)) continue; const t = casJazdy(D.map((w) => [w.f, w.w, Math.min(BRZDA, w.w / 2, w.f)]), dt).t, f = Math.max(t + BRZDA, this.kedy(P, q.x - P.pol - ODSTUP - (q.oproti && q.v > 1 ? 150 : 0))); if (f - BRZDA > t + 4000 || (z && f < z.f + 2 * BRZDA && t < z.f + BRZDA)) continue; if (f + BRZDA > this.kedy(P, P.B)) continue; // pred stanicou už dobieha podľa poriadku
      D.push({ f, w: 6e4, on: now }); Z.set(P.kl, D); hotove.add(P.kl); O.push(this.akoPrekazka(P)); zm = true;
    } if (zm) this.G.zmena = true; return zm;
  }
  /** zdržaný vlak je prekážkou pre ďalšie za ním */
  akoPrekazka(P) { const E = new Map(); let x = 0; for (const [e, d, l] of P.H) { const a = Math.max(0, P.x - P.pol - x), b = Math.min(l, P.x + P.pol - x); if (b > 0 && a < l) E.set(e, d > 0 ? [a, b, d] : [l - b, l - a, d]); x += l; } return { id: P.T.id, E, v: 0 }; }
  // ---------------------------------------------------------------- obchádzky hráča na nesprávnej koľaji
  /** návrh obchádzky od hry hráča; h = hráč z naTrati(); vráti upravený návrh alebo null */
  obchadzka(h, id, r, now = Date.now()) {
    const T = this.G.M && this.G.M.get(id), sled = (z) => Array.isArray(z) && z.length <= 80 && z.every((q) => Array.isArray(q) && Number.isInteger(q[0]) && q[0] >= 0 && q[0] < 1e7 && Math.abs(q[1]) === 1 && q[2] > 0 && q[2] < 6e4), cis = (v) => typeof v === 'number' && v > 0 && v < 6e4; if (!T || !h || this.ob.has(id) || this.G.ziv.has(id) || T.hav || !r || !sled([r.a, r.b]) || !sled(r.nove) || !sled(r.povodne) || !r.nove.length || !r.povodne.length || !cis(r.La) || !cis(r.Lo)) return null;
    if (!h.z.slice(0, Math.max(h.n, h.zn)).some(([e, s]) => this.smer.get(e) === -s)) return null; /* hráč nejde po nesprávnej koľaji */ const p = this.G.poloha(T, now); if (!p || Math.hypot((p.x - h.p.x) * 73200, (p.y - h.p.y) * 111200) > 9000) return null; const E = new Set(); for (const j of this.X.t[id % 10000] || []) { const u = this.X.u[j]; if (u) for (let k = 2; k < u.length; k += 2) E.add(u[k] >> 1); } if (!r.povodne.some((q) => E.has(q[0]))) return null;
    const c = (z) => z.map((q) => [q[0], q[1], +(+q[2]).toFixed(1)]), o = { a: c([r.a])[0], b: c([r.b])[0], nove: c(r.nove), povodne: c(r.povodne), La: r.La, Lo: r.Lo }; this.ob.set(id, { r: o, t: now }); this.I = null; return o;
  }
  /** hrany vlaku od miesta, kde práve je, po koniec šiestich úsekov: [hrana, smer, dĺžka, kedy na ňu vojde, kedy ju opustí]; x = čelo vlaku */
  cely(T, now) {
    const C = T.S, p = this.G.poloha(T, now), R = this.X.t[T.id % 10000]; if (!C || !R || !p) return null; const j0 = p.stoji ? Math.max(0, p.i - 1) : p.i - 1, K = []; let cel = 0;
    for (let j = j0; j < Math.min(R.length, j0 + 6); j++) {
      const u = this.X.u[R[j]]; if (!u || !C[j + 1] || C[j + 1].pr > 8e15) break; const H = this.hrany(u), L = H.reduce((s, q) => s + q[2], 0), z = H[H.length - 1], A = H[0][1] > 0 ? u[0] / 1e4 * H[0][2] : (1 - u[0] / 1e4) * H[0][2], B = L - (z[1] > 0 ? 1 - u[1] / 1e4 : u[1] / 1e4) * z[2], od = C[j].od, pr = C[j + 1].pr, kon = j + 2 < C.length ? C[j + 1].od : pr, cas = (x) => od + Math.max(0, Math.min(1, (x - A) / Math.max(1, B - A))) * (pr - od), l = K[K.length - 1];
      if (j === j0) { const f = p.stoji ? (p.i ? 1 : 0) : p.f, pol = /^(Pn|Sl)/.test(T.cislo) ? 100 : 55; cel = A + (B - A) * f + this.sto.posun(T, j, f, pol * 2) /* vlak nestojí presne v bode stanice */ + pol; } if (l && (l[0] !== H[0][0] || l[1] !== H[0][1])) break; // úvrať: ďalej sa cesta počíta až po nej
      let x = 0; H.forEach(([e, d, q], i) => { const a = i || l ? cas(x) : C[j].pr, b = i === H.length - 1 ? kon : cas(x + q); x += q; if (!i && l) l[4] = b; else K.push([e, d, q, a, b]); });
    } return { K, x: cel, stoji: p.stoji, i: p.i };
  }
  /** výpravca pošle vlak z poriadku po inej koľaji: r = { a, b, nove, povodne }, H = cesty hráčov (zoznamy hrán). Vráti text, prečo to nejde, alebo obchádzku */
  presmeruj(id, r, H, now = Date.now()) {
    const T = this.G.M && this.G.M.get(id), sled = (z, n) => Array.isArray(z) && z.length > 0 && z.length <= n && z.every((q) => Array.isArray(q) && Number.isInteger(q[0]) && q[0] >= 0 && q[0] < 1e7 && Math.abs(q[1]) === 1 && q[2] > 0 && q[2] < 6e4); if (!T || T.hav || this.G.ziv.has(id)) return 'Tento vlak sa teraz nedá presmerovať.'; if (!r || !sled([r.a, r.b], 2) || !sled(r.nove, 60) || !sled(r.povodne, 60)) return 'Cesta pre vlak nie je úplná.';
    const s = this.cely(T, now), rov = (p, q) => p && p[0] === q[0] && p[1] === q[1]; if (!s) return 'Vlak už nejde.'; const i = s.K.findIndex((q) => rov(q, r.a)); if (i < 0 || !r.povodne.every((q, n) => rov(s.K[i + 1 + n], q)) || !rov(s.K[i + 1 + r.povodne.length], r.b)) return 'Vlak medzitým odišiel ďalej, vyber cestu znova.';
    const star = this.ob.get(id); if (star && (!star.r.vyp || star.r.povodne.concat([star.r.b]).some((q) => s.K.findIndex((w) => rov(w, q)) >= i))) return 'Vlak už má postavenú inú cestu.'; const suma = (z) => z.reduce((a, q) => a + q[2], 0), kon = suma(s.K.slice(0, i + 1)), od = s.K[i][4]; if (kon - s.x < (s.stoji && od - now > 5000 ? 0 : 250)) return 'Vlak je už príliš blízko pri výhybke.';
    const P = s.K.slice(i + 1, i + 1 + r.povodne.length), a = P[0][3] - 6e4, b = P[P.length - 1][4] + 6e4, N = new Set(r.nove.map((q) => q[0])), La = suma(r.nove), Lo = Math.max(1, suma(P)); if (b > 8e15) return 'Vlak má pred sebou nehodu.'; if (La > 6000 || La > Lo * 3 + 500) return 'Obchádzka je príliš dlhá.'; if (r.nove.some((q) => s.K.some((w) => w[0] === q[0]))) return 'Cesta sa vracia na koľaj, po ktorej vlak ide.';
    for (const z of H) if (z.some((q) => N.has(q[0]))) return 'Koľaj má pridelenú hráč.'; const kto = this.kolizia(id, N, a, b); if (kto) return `Koľaj bude v tom čase obsadená, ide po nej ${kto}.`;
    const c = (z) => z.map((q) => [q[0], q[1], +(+q[2]).toFixed(1)]), o = { a: c([r.a])[0], b: c([r.b])[0], nove: c(r.nove), povodne: c(P), La: +La.toFixed(1), Lo: +Lo.toFixed(1), vyp: (this.cv = (this.cv || Math.floor(now / 1000)) + 1) }; this.ob.set(id, { r: o, t: now, od: a, do: b + 9e5 }); this.I = null; return o;
  }
  /** číslo iného vlaku, ktorý je medzi časmi a a b na niektorej hrane z N; '' = nikto */
  kolizia(id, N, a, b) {
    for (const T of this.G.V) {
      const C = T.S; if (T.id === id || !C || C[0].od > b || C[C.length - 1].pr < a) continue; const o = this.ob.get(T.id), mimo = o ? new Set(o.r.povodne.map((q) => q[0])) : null; if (o && o.r.nove.some((q) => N.has(q[0])) && (o.od || o.t) < b && (o.do ? o.do - 9e5 : o.t + 12e5) > a) return T.cislo;
      const R = this.X.t[T.id % 10000] || []; for (let j = 0; j < R.length && C[j + 1]; j++) { const kon = j + 2 < C.length ? C[j + 1].od : C[j + 1].pr; if (C[j].pr > b || kon < a) continue; const u = this.X.u[R[j]]; if (!u) continue; const H = this.hrany(u); if (!H.some((q) => N.has(q[0]))) continue; const L = H.reduce((s, q) => s + q[2], 0), cas = (x) => C[j].od + x / L * (C[j + 1].pr - C[j].od); let x = 0; for (let i = 0; i < H.length; i++) { const [e, , l] = H[i], od = i ? cas(x) - 3e4 : C[j].pr, po = i === H.length - 1 ? kon + 3e4 : cas(x + l) + 3e4; x += l; if (N.has(e) && !(mimo && mimo.has(e)) && od < b && po > a) return T.cislo; } }
    } return '';
  }
  /** výpravca zruší svoju zmenu koľaje, kým k nej vlak nedošiel */
  zrusPresmerovanie(id, now = Date.now()) { const o = this.ob.get(id), T = this.G.M && this.G.M.get(id), s = o && o.r.vyp && T ? this.cely(T, now) : null; if (!s) return false; const i = s.K.findIndex((q) => q[0] === o.r.a[0] && q[1] === o.r.a[1]); if (i < 0 || s.K.slice(0, i + 1).reduce((a, q) => a + q[2], 0) - s.x < (s.stoji ? 0 : 250)) return false; this.ob.delete(id); this.I = null; return true; }
  /** obchádzky vlakov, ktoré už došli alebo sú staré, sa zrušia; vráti ich čísla */
  uprac(now = Date.now()) { const L = []; for (const [id, o] of this.ob) { const T = this.G.M.get(id); if (!T || (o.do ? now > o.do : now - o.t > 12e5) || !this.G.poloha(T, now)) { this.ob.delete(id); L.push(id); } } return L; }
  /** pridelené cesty hráčov ako obsadené úseky pre vlaky, ktoré ešte nevyšli; H = [{ z, n, zn, v, stoji }] */
  obsadene(H, now = Date.now()) {
    const O = []; for (const h of H) { if (h.stoji > 9e5) continue; const v = Math.max(RYCHLOST, Math.abs(h.v)), n = h.stoji > 45000 ? h.zn : h.n; let d = 0; for (let i = 0; i < n; i++) { const [e, s] = h.z[i], u = this.usek.get(e), l = i < h.zn ? 0 : this.dlzka(e); if (u && this.smer.get(e) !== -s /* na nesprávnej koľaji ho vlak obíde */) O.push({ id: h.g || -1, u: u[0], a: now + d / v * 1000 - 30000, b: now + (d + l) / v * 1000 + (i < h.zn ? 90000 : 60000), s: u[1] * s > 0 ? 0 : 1 }); d += l; } } return O;
  }
}
