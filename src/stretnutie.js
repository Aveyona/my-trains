// Aby proti sebe na jednu koľaj nevošli dva vlaky: automatický vlak nevyjde zo stanice, kým má hráč na jeho ceste postavenú cestu oproti,
// a hráč má pred úsekom, po ktorom už oproti ide vlak, návestidlo Stoj. Keby sa predsa stretli, automatický vlak vycúva a uvoľní trať.
// Pracuje s cestovným poriadkom celej trate, nielen s vlakmi v dohľade, a platí aj bez servera premávky.
import { navrhni } from './obchadzka.js';
const DALEKO = 26000, VOPRED = 4500, ZA = 250, CUVA = 90000, CAKA = 30, STAL = 45, NAJ = 12e5, NECAKA = 12e4;

export class Stretnutia {
  /** ai = AiVlaky */
  constructor(ai) { this.ai = ai; this.H = new Map(); this.reset(); }
  reset() { this.drz = new Set(); this.cuva = new Map(); this.prek = []; this.t = 0; this.idem = 0; this.stoji = 0; this.stop = new Set(); /* idúce vlaky, ktoré hráča na nesprávnej koľaji nemajú kade obísť */ this.bez = new Set(); this.obch = new Map(); this.odch = { t: 0, od: 0, id: 0 }; }
  /** hrany jazdy zo zastávky i do ďalšej: { H: [[hrana, smer, od, do]], L } v metroch od začiatku prvej hrany, A a B = začiatok a koniec jazdy */
  jazda(T, i) {
    const X = this.ai.trate, j = (X.t[T.id % 10000] || [])[i], u = X.u[j]; if (!u) return null; let q = this.H.get(j); if (q) return q; const H = []; let x = 0;
    for (let k = 2; k < u.length; k += 2) { const l = u[k + 1]; H.push([u[k] >> 1, u[k] & 1 ? -1 : 1, x, x + l]); x += l; }
    const a = H[0], z = H[H.length - 1], la = a[3] - a[2], lz = z[3] - z[2]; q = { H, A: a[1] > 0 ? u[0] / 1e4 * la : (1 - u[0] / 1e4) * la, B: x - (z[1] > 0 ? 1 - u[1] / 1e4 : u[1] / 1e4) * lz }; this.H.set(j, q); return q;
  }
  /** kadiaľ vlak do najbližšej stanice ešte pôjde: hrana -> [od, do, smer] po koľaji; p = poloha z poriadku, pri stojacom celá ďalšia jazda */
  zvysok(T, p) {
    const J = this.jazda(T, p.stoji ? p.i : p.i - 1), M = new Map(); if (!J) return M; const x = p.stoji ? J.A : J.A + (J.B - J.A) * p.f - ZA;
    for (const [e, s, a, b] of J.H) { const o = Math.max(a, x), d = Math.min(b, J.B); if (d > o) M.set(e, s > 0 ? [o - a, d - a, s] : [b - d, b - o, s]); } return M;
  }
  /** hlavné návestidlá na ceste, vzdialenosti od čela */
  hlavne(cesta) { const o = []; for (const p of cesta) for (const n of this.ai.h.world.navest.get(p.e) || []) if (n.dir === p.sign && n.kind === 'm' && !n.dwarf && (n.s - p.from) * p.sign > 0) o.push(p.d0 + (n.s - p.from) * p.sign); return o.sort((a, b) => a - b); }
  /** pôjde vlak v s cestou v.M proti smeru niektorej z hrán R (hrana -> smer hráča)? Pri jazde po nesprávnej koľaji ho vlak obíde (src/obchadzka.js), ak má kade. */
  proti(v, R) { const b = this.bez.has(v.T.id); for (const [e, q] of v.M) { const s = R.get(e); if (s === -q[2] && (b || !this.ai.zla(e, s))) return true; } return false; }
  /** ide hráč s cestou Z po nesprávnej koľaji oproti vlaku v a vlak nemá výhybku, ktorou by prešiel na druhú koľaj? Výsledok platí 3 s. */
  neobide(v, Z, now) {
    const { ai } = this, id = v.T.id; let je = false; for (const [e, q] of v.M) { const s = Z.get(e); if (s === -q[2] && ai.zla(e, s)) { je = true; break; } } if (!je) { this.obch.delete(id); return false; }
    const vid = !!(ai.V.get(id) || {}).ok && !ai.skryte.has(id), m = this.obch.get(id); if (m && now - m.t < 3000 && m.vid === vid) return m.nie; const i = v.p.stoji ? v.p.i : v.p.i - 1, J = this.jazda(v.T, i), D = this.jazda(v.T, i + 1), net = ai.h.net, K = J.H.map(([e, s, a, b]) => [e, s, b - a]);
    if (D) for (const [e, s, a, b] of D.H) { const z = K[K.length - 1]; if (z[0] !== e || z[1] !== s) K.push([e, s, b - a]); } const x = v.p.stoji ? J.A : J.A + (J.B - J.A) * v.p.f; let h = J.H.findIndex((q) => q[3] > x); if (h < 0) h = J.H.length - 1;
    const zle = (e, s) => Z.get(e) === -s, nie = !navrhni(net, K, h, J.H[h][3] - x, h, zle, zle, vid, (e) => this.pod.has(e)); this.obch.set(id, { t: now, vid, nie }); return nie;
  }
  /** stihne hráč prejsť spoločný úsek M skôr, než naň vlak v príde? V stanici tak nečaká na vlak, ktorý je ešte ďaleko; pred dlhou jednokoľajkou áno. */
  stihne(v, M, C) {
    let d = 0, kon = 0; for (const [e, q] of v.M) { if (M.has(e)) break; d += q[1] - q[0]; } for (const e of M.keys()) { const c = C.get(e); kon = Math.max(kon, c.d0 + c.len); }
    const { h } = this.ai; return d / Math.max(5, v.p.v) > (kon + (h.vlak.L || 0) + 100) / Math.max(10, Math.abs(h.S.v)) * 1.3 + 60;
  }
  /** najbližších 400 m vlaku, ktorý pred hráčom stojí */
  kus(M) { const o = new Map(); let d = 400; for (const [e, [a, b, s]] of M) { const l = Math.min(d, b - a); o.set(e, s > 0 ? [a, a + l, s] : [b - l, b, s]); d -= l; if (d <= 0) break; } return o; }

  /** raz za 400 ms; ja = koľaje pod vlakom hráča, cesta = I.path, zab = vlaky, ktoré vedú hráči */
  krok(graf, now, ja, cesta, zab) {
    const { ai } = this, { net, center, S } = ai.h, dt = Math.min(now - (this.t || now), 36e5); this.t = now; this.prek = []; const drz0 = this.drz; this.drz = new Set(); const stop0 = this.stop; this.stop = new Set(); this.bez = new Set(); if (ai.volno || !ja || !S.run || S.sleduj) { this.cuva.clear(); return; }
    if (Math.abs(S.v) > 1) this.idem = now; if (Math.abs(S.v) > 0.3 || !this.stoji) this.stoji = now; const vlaky = []; for (const T of graf.dnes(now)) {
      if ((zab && zab.has(T.id)) || T.id === ai.h.mojGvd() || T.hav || ai.ob.has(T.id) || !ai.trate.t[T.id % 10000]) continue; const of = ai.off.get(T.id) || 0, p = graf.poloha(T, now - of); if (!p || p.havaria || Math.hypot(net.X(p.x * 1e7) - center.x, net.Z(p.y * 1e7) - center.z) > DALEKO) continue; if (p.stoji && p.i >= T.Z.length - 1) { this.cuva.delete(T.id); continue; } vlaky.push({ T, p, of, M: this.zvysok(T, p) });
    }
    // vlaky, ktoré už idú: na koľaji, po ktorej prídu oproti, je pre hráča Stoj
    const C = new Map(cesta.map((q) => [q.e, q])), Z = new Map(cesta.map((q) => [q.e, q.sign])); this.pod = ja.M; for (const [e, r] of ja.M) Z.set(e, r[2] * ja.sm); for (const v of vlaky) if (this.neobide(v, Z, now)) this.bez.add(v.T.id); for (const v of vlaky) { if (v.p.stoji || this.cuva.has(v.T.id) || ai.skryte.has(v.T.id)) continue;
      if (this.bez.has(v.T.id)) { // hráč ide po nesprávnej koľaji a vlak nemá kade: zastane na trati, a keď hráč nejde ďalej, vráti sa
        const id = v.T.id, g = ai.V.get(id), vid = g && g.ok; if (this.idem && now - this.stoji > STAL * 1000) { this.cuva.set(id, { stav: vid ? 'cuva' : 'prec', t: now, v: 0, x: 0 }); if (vid) this.cuvam(v.T); continue; }
        this.stop.add(id); if (!g) ai.off.set(id, v.of + (stop0.has(id) ? dt : Math.min(dt, 1200))); this.prek.push({ id: 'ide' + id, cislo: v.T.cislo, v: 0, sm: 1, M: this.kus(v.M) }); continue; }
      const M = new Map(); for (const [e, q] of v.M) { const c = C.get(e); if (c && c.sign === -q[2] && !ai.zla(e, c.sign)) M.set(e, q); } if (M.size && !this.stihne(v, M, C)) this.prek.push({ id: 'ide' + v.T.id, cislo: v.T.cislo, v: 0, sm: 1, M }); }
    // cesta, ktorú má hráč: koľaj pod vlakom a po najbližšie návestidlo, za chôdze aj ďalej, kým neprejde na Stoj
    const R = new Map(), N = this.hlavne(cesta), W = this.stoj(cesta, N); for (const [e, r] of ja.M) R.set(e, r[2] * ja.sm); let kon = N.length ? N[0] : 1e9; if (now - this.idem < 90000) for (let i = 0; i < N.length && N[i] < VOPRED && !W(i); i++) kon = i + 1 < N.length ? N[i + 1] : 1e9; for (const q of cesta) { if (q.d0 >= kon) break; if (!R.has(q.e)) R.set(q.e, q.sign); }
    this.R = R; for (const v of vlaky) {
      const { T, p, of } = v, r = this.cuva.get(T.id); if (r && r.stav === 'prec') { if (now - r.t < NAJ && (this.bez.has(T.id) || this.proti(v, R))) { ai.skryte.set(T.id, performance.now() + 15000); continue; } this.cuva.delete(T.id); }
      if (!p.stoji || graf.casySkut(T)[p.i].od - (now - of) > 3000 || !(this.bez.has(T.id) || this.proti(v, R))) continue; if (this.idem && !r && ((this.bez.has(T.id) && now - this.stoji > STAL * 1000) || (now - this.stoji > 12e4 && N.length && N[0] < 300 && W(0)))) /* hráč stojí pred stanicou na koľaji, po ktorej má vlak odísť: jeden musí ustúpiť */ { this.cuva.set(T.id, { stav: 'prec', t: now, v: 0, x: 0 }); ai.skryte.set(T.id, performance.now() + 15000); continue; } this.drz.add(T.id); if (!ai.V.has(T.id)) ai.off.set(T.id, of + (drz0.has(T.id) ? dt : Math.min(dt, 1200))); // mimo dohľadu; vlak v krajine zdrží AiVlaky
    }
  }
  /** je i-te návestidlo pre hráča na Stoj? */
  stoj(cesta, N) {
    const L = (this.ai.h.navest && this.ai.h.navest.L) || [], c = L.filter((q) => q.n.kind === 'm' && q.stav === 'stoj').map((q) => q.d); return (i) => c.some((d) => Math.abs(d - N[i]) < 60) || this.prek.some((o) => cesta.some((p) => { const r = o.M.get(p.e); if (!r) return false; const x = (r[p.sign > 0 ? 0 : 1] - p.from) * p.sign + p.d0, y = (r[p.sign > 0 ? 1 : 0] - p.from) * p.sign + p.d0; return y > N[i] && x < (N[i + 1] ?? N[i] + 1500); }));
  }
  /** hráč by mal odísť, no na jeho ceste stojí vlak id z poriadku (0 = nevie sa ktorý); volá sa opakovane, kým odchod nie je povolený */
  cakaOdchod(id) { const now = Date.now(), o = this.odch; if (now - o.t > 5000 || o.id !== id) o.od = now; o.t = now; o.id = id; }
  /** odchod čaká len na tento stojaci vlak už príliš dlho: automatika uhne vždy */
  uhne(id, now) { const o = this.odch; return o.id === id && now - o.t < 5000 && now - o.od > NECAKA; }
  /** vzdialenosť od čela k poslednému hlavnému návestidlu pred miestom gap metrov ďaleko, 0 = žiadne; C = [[hrana, smer, odkiaľ]] */
  vchod(C, gap) { const { net, world } = this.ai.h; let d = 0, naj = 0; for (const [e, q, s0] of C) { const E = net.edges[e]; if (!E || d > gap) break; const s = s0 === undefined ? (q > 0 ? 0 : E.len) : s0; for (const n of world.navest.get(e) || []) { const x = d + (n.s - s) * q; if (n.dir === q && n.kind === 'm' && !n.dwarf && x > d && x < gap - 60 && x > naj) naj = x; } d += q > 0 ? E.len - s : s; } return naj; }
  /** vlak g stojí čelom k stojacemu hráčovi: po chvíli začne cúvať. Vráti rýchlosť cúvania v m/s, 0 = necúva, null = trať je voľná a vlak zmizne */
  ustup(T, g, p, dt, now, odisiel, graf) {
    const q = g.pr; let r = this.cuva.get(T.id); if (!r) { const caka = q && q.oproti && !q.o.vrak && (q.o.id === 'ja' || q.o.hrac) && Math.abs(q.o.v || 0) < 0.3 && q.gap < (g.vch ? 1900 : 700) && Math.abs(g.vs || 0) < 0.1 && odisiel; g.cel = caka ? (g.cel || 0) + dt : 0; if (g.cel < (p.stoji ? CAKA / 2 : CAKA) || this.ai.ob.has(T.id)) return 0; g.cel = 0; r = { stav: 'cuva', t: now, v: 0, x: 0 }; this.cuva.set(T.id, r); if (q.o.id === 'ja') this.cuvam(T); }
    if (r.stav !== 'cuva') return 0; if (p.stoji || now - r.t > CUVA || r.x > 600 || (p.v < 1 && r.x > 5)) { r.stav = 'prec'; r.t = now; return null; }
    if (p.v < 1) { const of = this.ai.off.get(T.id) || 0; for (let k = 500; k < 24e5; k += 500) { const z = graf.poloha(T, now - of - k); if (!z || z.stoji) break; if (z.v >= 1) { this.ai.off.set(T.id, of + k); return 0; } } r.x = 6; return 0; } // zdržal ho server: cúva od miesta, kde začal stáť
    r.v = Math.min(8.3, p.v * 3, r.v + 0.35 * dt); r.x += r.v * dt; return r.v;
  }
  cuvam() { /* nastaví hra */ }
  /** číslo vlaku, pre ktorý hráč stojí a nemôže za to: oproti je vlak alebo je pred ním Stoj pre vlak oproti */
  cakam(navest) {
    const { ai } = this, { S } = ai.h; if (Math.abs(S.v) > 0.05) return ''; if (ai.pred && ai.pred.oproti && !ai.pred.vrak && ai.pred.d < 700) return ai.pred.cislo; const n = navest.najblizsie; return n && n.stav === 'stoj' && n.d < 500 && n.pre ? n.pre : '';
  }
}
