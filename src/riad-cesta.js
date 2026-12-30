// Vlakové cesty v stanici: nájde cestu medzi dvomi koľajami, zistí, čo jej prekáža, a postavenú cestu časom vráti automatike.
// Výhybku pod vlakom ani v postavenej ceste neprestaví. Posledné slovo má server (server/premavka/kolajisko.mjs).
import { hladaj, pouzi } from './obchadzka.js';

export const DRZI = 180000; // ako dlho ostane cesta alebo ručne prestavená výhybka bez vlaku
const von = (q) => q[0] * 2 + (q[1] > 0 ? 1 : 0), dnu = (q) => q[0] * 2 + (q[1] > 0 ? 0 : 1), DOPREDU = 3000, ODCHOD = 90000;

/** výhybky na slede hrán z a kam majú viesť: [[koniec hrany, cieľová hrana]] */
export function polohy(links, z) { const o = []; for (let i = 1; i < z.length; i++) for (const [k, c] of [[von(z[i - 1]), z[i][0]], [dnu(z[i]), z[i - 1][0]]]) if ((links.get(k) || []).length > 1) o.push([k, c]); return o; }
/** najkratšia cesta z hrany a na hranu b niektorým smerom; najprv mimo obsadených hrán, potom hocikade */
export function najdi(net, a, b, plna) {
  if (a === b || !net.edges[a] || !net.edges[b]) return null; const C = new Map([[b * 2, 0], [b * 2 + 1, 1]]); for (const blok of [(e) => plna(e), () => false]) { let naj = null; for (const s of [1, -1]) { const r = hladaj(net, [a, s], C, blok, 6000); if (!r) continue; const z = [[a, s], ...r[0].map((q) => [q[0], q[1]]), [b, r[1] ? 1 : -1]], d = r[0].reduce((t, q) => t + q[2], 0); if (!naj || d < naj.d) naj = { z, d }; } if (naj) return naj.z; } return null;
}
/** automatický vlak na koľajach: K = [[hrana, smer, dĺžka]], x = stred vlaku, L = dĺžka, po = pokiaľ má cestu; r = obchádzka zo servera */
export function sledVlaku(graf, T, p, now, r) {
  const X = graf.trate, R = X && X.t[T.id % 10000]; if (!R || !p) return null; const usek = (j) => { const u = X.u[R[j]]; if (!u) return null; const H = []; for (let k = 2; k < u.length; k += 2) H.push([u[k] >> 1, u[k] & 1 ? -1 : 1, u[k + 1]]); const z = H[H.length - 1], S = H.reduce((s, q) => s + q[2], 0); return { H, A: H[0][1] > 0 ? u[0] / 1e4 * H[0][2] : (1 - u[0] / 1e4) * H[0][2], B: S - (z[1] > 0 ? 1 - u[1] / 1e4 : u[1] / 1e4) * z[2], S }; };
  const j = p.stoji ? Math.max(0, p.i - 1) : p.i - 1, f = p.stoji ? (p.i ? 1 : 0) : p.f, a = usek(j), b = usek(j + 1); if (!a) return null; const L = T.typ === 'Pn' || T.typ === 'Sl' ? 200 : 110, C = graf.casy(T)[p.i], ide = !p.stoji || (C && C.od - now < ODCHOD), o = { K: a.H.slice(), x: a.A + (a.B - a.A) * f };
  if (b) { const z = a.H[a.H.length - 1], q = b.H[0]; if (z[0] === q[0] && z[1] === q[1]) o.K.push(...b.H.slice(1)); } const konS = p.stoji ? 1e9 : a.B + L / 2; if (r) pouzi(o, r, 1e9); return { K: o.K, x: o.x, L, od: o.x - L / 2, po: ide ? Math.min(o.x + L / 2 + DOPREDU, konS) : o.x + L / 2 };
}
/** iná koľaj pre automatický vlak: q = sledVlaku, ciel = hrana, cez ktorú má ísť; vráti { a, b, nove, povodne, La, Lo } alebo text, prečo to nejde */
export function najdiKolaj(net, q, stoji, ciel, plna) {
  if (q.K.some((w) => w[0] === ciel)) return 'Vlak po tejto koľaji ide aj tak.'; const celo = q.x + q.L / 2, mimo = (e) => q.K.some((w) => w[0] === e), len = (z) => z.reduce((a, w) => a + w[2], 0); let kon = 0, naj = null;
  for (let i = 0; i < q.K.length - 2; i++) {
    const [e, d, l] = q.K[i]; kon += l; if (!net.edges[e] || kon - celo < (stoji ? 0 : 300)) continue; if (kon - l > celo + 5000) break; const C = new Map([[ciel * 2, 0], [ciel * 2 + 1, 1]]), r = hladaj(net, [e, d], C, (x) => (x !== ciel && mimo(x)) || plna(x), 5000); if (!r) continue;
    const t = [ciel, r[1] ? 1 : -1, net.edges[ciel].len], J = new Map(); for (let j = i + 2; j < q.K.length; j++) if (net.edges[q.K[j][0]]) J.set(q.K[j][0] * 2 + (q.K[j][1] > 0 ? 1 : 0), j); const v = hladaj(net, t, J, (x, s) => plna(x) || (mimo(x) && !J.has(x * 2 + (s > 0 ? 1 : 0))), 5000); if (!v) continue;
    const nove = [...r[0], t, ...v[0]].map((w) => [w[0], w[1], +w[2].toFixed(1)]), povodne = q.K.slice(i + 1, v[1]), o = { a: q.K[i], b: q.K[v[1]], nove, povodne, La: len(nove), Lo: Math.max(1, len(povodne)) }; if (new Set(nove.map((w) => w[0])).size === nove.length && (!naj || o.La < naj.La - 1)) naj = o;
  } return naj || (plna(ciel) ? 'Koľaj je obsadená.' : 'Vlak sa na túto koľaj odtiaľto nedostane.');
}
/** hrany sledu, ktorých sa dotýka úsek od..po metrov */
export function hrany(K, od, po) { const o = []; let s = 0; for (const [e, d, l] of K) { if (s < po && s + l > od) o.push([e, d]); s += l; } return o; }

/** postavené cesty a ručne prestavené výhybky výpravcu */
export class Cesty {
  /** h = { links(), plati(key) = kam výhybka teraz vedie, posli(key, cieľ), vlaky() = [{ kto, z: sled hrán s cestou, hrac }], zmena(), hlas(text, zle) } */
  constructor(h) { this.h = h; this.C = []; this.R = new Map(); this.f = []; this.n = 0; }
  get nieco() { return !!(this.C.length || this.R.size || this.f.length); }
  /** kto má výhybku vo svojej ceste: meno vlaku, 'postavená cesta' alebo '' */
  kto(key, okrem) { const ma = (z) => { for (let i = 1; i < z.length; i++) if (von(z[i - 1]) === key || dnu(z[i]) === key) return true; return false; }; for (const v of this.h.vlaky()) if (ma(v.z)) return v.kto; for (const c of this.C) if (c !== okrem && ma(c.z)) return 'postavená cesta'; return ''; }
  /** prečo sa cesta z nedá postaviť; '' = dá */
  prekazka(z) {
    const V = this.h.vlaky(); for (let i = 1; i < z.length; i++) for (const v of V) if (v.z.some((q) => q[0] === z[i][0])) return `Na koľaji je alebo ju má pridelenú ${v.kto}.`;
    for (const c of this.C) if (z.some(([e, s], i) => c.z.some((q, k) => q[0] === e && !(i === 0 && k === c.z.length - 1 && q[1] === s) && !(k === 0 && i === z.length - 1 && q[1] === s)))) return 'Križuje inú postavenú cestu. Najprv ju zruš.';
    for (const [k, c] of polohy(this.h.links(), z)) { if (this.h.plati(k) === c) continue; const kto = this.kto(k); if (kto) return `Výhybku na ceste má ${kto}.`; } return '';
  }
  postav(z, popis, now = Date.now()) {
    const zle = this.prekazka(z); if (zle) return zle; const V = polohy(this.h.links(), z).map(([k, c]) => { const r = this.R.get(k), p = r ? r.pred : this.h.plati(k); this.R.delete(k); return [k, c, p]; }), c = { id: ++this.n, z, V, popis, do: now + DRZI, over: 0, vlak: false }; for (const [k, q] of V) if (this.h.plati(k) !== q) this.f.push([k, q]); this.C.push(c); this.h.zmena(); return '';
  }
  prehod(key, ciel, now = Date.now()) { const kto = this.kto(key); if (kto) return kto === 'postavená cesta' ? 'Výhybka je v postavenej ceste. Najprv ju zruš.' : `Výhybku má v ceste ${kto}. Prestavíš ju, až keď prejde.`; const r = this.R.get(key); this.R.set(key, { pred: r ? r.pred : this.h.plati(key), ciel, do: now + DRZI }); this.f.push([key, ciel]); this.h.zmena(); return ''; }
  /** výhybky späť tam, kde boli; tie, ktoré medzitým prestavil niekto iný alebo ich má vlak, ostanú */
  vrat(V, okrem) { for (const [k, c, p] of V) { this.f = this.f.filter((q) => q[0] !== k); if (p !== c && this.h.plati(k) === c && !this.kto(k, okrem)) this.f.push([k, p]); } }
  zrus(id) { const c = this.C.find((q) => q.id === id); if (!c) return; this.C = this.C.filter((q) => q !== c); this.vrat(c.V, c); this.h.zmena(); }
  /** ručne prestavené výhybky hneď vrátiť automatike, postavené cesty ostanú */
  vratRucne() { const R = [...this.R]; this.R.clear(); this.vrat(R.map(([k, r]) => [k, r.ciel, r.pred])); }
  /** výpravca skončil: všetko hneď vrátiť automatike */
  koniec() { const C = this.C; this.C = []; for (const c of C) this.vrat(c.V); this.vrat([...this.R].map(([k, r]) => [k, r.ciel, r.pred])); this.R.clear(); while (this.f.length) this.h.posli(...this.f.shift()); this.h.zmena(); }
  /** päťkrát za sekundu: posiela po jednej výhybke, aby server správy nezahodil */
  krok(now = Date.now()) {
    if (this.f.length) this.h.posli(...this.f.shift()); let zm = false; const V = this.h.vlaky();
    for (const c of [...this.C]) {
      if (!c.over && !this.f.length) c.over = now + 2500; if (c.over > 1 && now > c.over) { c.over = 1; if (c.V.some(([k, q]) => this.h.plati(k) !== q)) { this.zrus(c.id); this.h.hlas('Cesta sa nepostavila, výhybku drží vlak alebo server neodpovedal. Skús to znova.', 1); continue; } }
      const na = V.some((v) => v.hrac && v.z.some((q) => c.z.some((w, i) => i && w[0] === q[0]))); if (na) c.vlak = true; if (c.vlak && !na) { this.C = this.C.filter((q) => q !== c); zm = true; continue; } /* vlak prešiel, cesta sa rozpadla */ if (now > c.do && !na) { this.zrus(c.id); this.h.hlas(`Cesta ${c.popis} sa po 3 minútach bez vlaku zrušila.`); }
    }
    for (const [k, r] of this.R) if (now > r.do) { this.R.delete(k); this.vrat([[k, r.ciel, r.pred]]); zm = true; } if (zm) this.h.zmena();
  }
}
