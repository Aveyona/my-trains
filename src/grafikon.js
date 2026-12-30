// Skutočný grafikon (assets/grafikon.json z tools/grafikon.py): polohu AI vlaku počíta každý klient z hodín, server drží len zásahy výpravcu.
import { cestaStanic } from './cestovny.js';

const KX = 73200, KY = 111200, MIN_STAT = 30000, NAVYSE = 0.05; // najkratší pobyt pri meškaní a rezerva v jazdnom čase, rovnako v includes/grafikon.php
export const TYP = { Os: ['osobak', '#7bc96f'], REX: ['osobak', '#c9d65a'], Zr: ['osobak', '#c9d65a'], RRR: ['rychlik', '#ffd23f'], R: ['rychlik', '#ff6b5e'], Ex: ['ic', '#ff6b5e'], EC: ['ic', '#c58bff'], IC: ['ic', '#c58bff'], SC: ['ic', '#c58bff'], RJ: ['ic', '#ffd23f'], rj: ['ic', '#c58bff'], rjx: ['ic', '#c58bff'], EN: ['nocny', '#7fa8ff'], LE: ['ic', '#c58bff'], Pn: ['naklad', '#d9a066'], Sl: ['servis', '#ff8a1f'] };
/** polnoc daného dňa (rok-mesiac-deň + n dní) v slovenskom čase */
function polnoc(od, n) {
  const [r, m, d] = od.split('-').map(Number), u = Date.UTC(r, m - 1, d + n, 12), p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bratislava', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(u).map((q) => [q.type, +q.value]));
  return u - (p.hour * 60 + p.minute) * 60000;
}

const POBYT = 60000, S_LUDMI = new Set(['Os', 'REX', 'Zr', 'RRR', 'R', 'Ex', 'EC', 'IC', 'SC', 'RJ', 'rj', 'rjx', 'EN', 'LE']); // najkratšie státie vlaku s cestujúcimi v stanici
const BRZDA = 15000; // ms jazdy, za ktoré vlak pred zastavením na trati zabrzdí (rovnako dlho sa rozbieha)
/** zastavenia na trati v poradí: z = [[kedy, ako dlho], …] od servera (plynulé), stoj = pred nehodou */
const zastavenia = (C) => { const o = C.stoj ? [[C.stoj.f, C.stoj.w, 0]] : []; for (const [f, w] of C.z || []) o.push([f, w, Math.min(BRZDA, w / 2, f)]); return o.sort((a, b) => a[0] - b[0]); };
/** čas jazdy bez státia po dt0 ms od odchodu; k = 0 stojí … 1 plná rýchlosť */
export function casJazdy(L, dt0) { let s = 0; for (const [f, w, h] of L) { const e = dt0 - s - (f - h); if (e <= 0) break; if (h && e < 2 * h) return { t: f - h + e - e * e / 4 / h, k: 1 - e / 2 / h }; if (e < w) return { t: f, k: 0 }; if (h && e < w + 2 * h) { const a = e - w; return { t: f + a * a / 4 / h, k: a / 2 / h }; } s += w; } return { t: dt0 - s, k: 1 }; }
export class Grafikon {
  constructor(d) { this.d = d; this.zas = new Map(); this.zv = 0; this.trate = null; this.hav = []; this.odt = []; this.ziv = new Map(); this.odis = new Map(); this.zdr = new Map(); this.zmena = true; this.usek = new Map(); this.den = -1; this.vied = new Set(); this.vlastne = new Map(); }
  /** vlastný vlak výpravcu (server/premavka/vlastne.mjs) sa pridá medzi vlaky z poriadku; q = null ho odoberie */
  vlastny(id, q) { if (q) this.vlastne.set(id, q); else this.vlastne.delete(id); if (!this.V) return; const i = this.V.findIndex((T) => T.id === id); if (i >= 0) this.V.splice(i, 1); this.M.delete(id); if (q) this.pridajVlastny(q); else for (const k of [...this.odis.keys()]) if (Math.floor(k / 128) === id) this.odis.delete(k); this.zmena = true; }
  pridajVlastny(q) { const T = { id: q.id, cislo: q.cislo, nazov: q.co, z: q.z, ciel: q.ciel, typ: q.typ || 'Pn', mim: false, vlastny: q, Z: q.Z.map(([st, pr, od]) => ({ st, pr, od })) }; this.V.push(T); this.M.set(q.id, T); if (this.trate) this.trate.t[q.id % 10000] = q.R; else this.trateNove = 1; }
  /** zoznam vlakov dneška a tých, čo vyšli včera pred polnocou */
  dnes(now = Date.now()) {
    if (this.V && now < this.kon && now >= this.zac) return this.V;
    let n = Math.floor((now - polnoc(this.d.od, 0)) / 864e5); while (polnoc(this.d.od, n + 1) <= now) n++; while (polnoc(this.d.od, n) > now) n--;
    this.zac = polnoc(this.d.od, n); this.kon = polnoc(this.d.od, n + 1); const V = this.V = [];
    for (const q of [n - 1, n]) { const z = polnoc(this.d.od, q); if (q < 0 || q >= this.d.dni) continue; this.d.tr.forEach((t, i) => { if (this.d.mim && i >= this.d.mim && this.bezMim) return; if (!(parseInt(this.d.cal[t[2]][q >> 2], 16) >> (q & 3) & 1)) return; const s = t[5]; if (q < n && s[s.length - 2] < 2870) return; const Z = []; for (let k = 0; k < s.length; k += 3) Z.push({ st: s[k], pr: z + s[k + 1] * 30000, od: z + s[k + 2] * 30000 }); V.push({ id: q * 10000 + i, cislo: t[0], nazov: t[1], z: t[3], ciel: t[4], typ: t[0].split(' ')[0], mim: !!this.d.mim && i >= this.d.mim, Z }); }); }
    this.M = new Map(V.map((v) => [v.id, v])); for (const q of this.vlastne.values()) this.pridajVlastny(q); for (const k of this.odis.keys()) if (!this.M.has(Math.floor(k / 128))) this.odis.delete(k); this.zmena = true; this.riad(now); return V;
  }
  vlak(id) { this.dnes(); return this.M.get(id); }
  /** zásahy výpravcu zo servera: [[vlak, { poradie zastávky: sekundy }, verzia], …] */
  zasahy(Q) { for (const [id, z, v] of Q) { this.zas.set(id, z); this.zv = Math.max(this.zv, v); const T = this.M && this.M.get(id); if (T) T.S = null; } if (Q.length) this.zmena = true; }
  /** automatika: rozostupy, križovanie na jednokoľajke, čakanie pred haváriou. Prejde všetky odchody v poradí času
   *  a každému vlaku nájde najskorší odchod, pri ktorom sú koľajové úseky pred ním voľné. Už odídené vlaky nemení. */
  riad(now = Date.now()) {
    if (this.zoServera(now)) return;
    const X = this.trate; if (!X || !this.V) return; this.zmena = false; const pred = this.tRV === this.V ? this.tR || 0 : 0; /* dokedy je známe, kto už odišiel */ this.tR = now; this.tRV = this.V; for (const id of this.ziv.keys()) this.vied.add(id); const RES = new Map(), H = [], dop = (c, o) => { let l = RES.get(c); if (!l) RES.set(c, l = []); l.push(o); };
    const vloz = (q) => { let i = H.length; H.push(q); while (i) { const p = (i - 1) >> 1; if (H[p].k <= q.k) break; H[i] = H[p]; i = p; } H[i] = q; }, vyber = () => { const v = H[0], q = H.pop(); if (H.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= H.length) break; if (c + 1 < H.length && H[c + 1].k < H[c].k) c++; if (H[c].k >= q.k) break; H[i] = H[c]; i = c; } H[i] = q; } return v; };
    this.rad = new Map([...this.vlastne.values()].sort((a, b) => (a.kedy || 0) - (b.kedy || 0) || a.id - b.id).map((q, k) => [q.id, 1e13 * (k + 1)]));
    for (const h of this.hav) for (const c of h.useky || []) dop(c, { a: h.cas - 30000, b: h.koniec + 60000, s: -1, m: 1e9, id: 0, c: 'havária na trati' });
    for (const o of this.hraciNaTrati || []) dop(o.u, { a: o.a, b: o.b, s: o.s, m: 1e9, id: o.id, c: 'hráča' }); // len na serveri
    for (const T of this.V) { const z = this.zas.get(T.id) || {}, zi = this.ziv.get(T.id), Z = T.Z; T.S = [{ st: Z[0].st, pr: Z[0].pr, od: 0, cak: '' }]; this.nehodaVlaku(T); const p = T.vlastny ? -this.poradie(T, 0) : EXP[T.typ] ? 120000 : 0; vloz({ k: Z[0].od - p, T, i: 0, r: Z[0].od + (z[0] || 0) * 1000, z, zi }); }
    while (H.length) {
      const { T, i, r, z, zi } = vyber(), vl = !!T.vlastny, Z = T.Z, s = T.S[i], u = X.t[T.id % 10000][i], R = X.r[u] || []; if (T.hav && r > T.hav.cas) { for (let k = i; k < Z.length; k++) { if (k > i) T.S.push({ st: Z[k].st, pr: 9e15, od: 9e15, cak: '' }); else s.od = 9e15; } continue; }
      let t = r; const kl = T.id * 128 + i, bol = this.odis.get(kl); if (zi && zi.i === i && zi.stoji) t = Math.max(t, now + 15000); // vlak hráča ešte neodišiel
      if (bol === undefined && r < pred && !this.vied.has(T.id)) t = Math.max(t, pred); // doteraz stál (čakal na hráča alebo iný vlak): po uvoľnení odíde teraz, nie spätne v minulosti
      const jazda = (t) => { const m = Math.max(0, t - Z[i].od), d = Z[i + 1].pr - Z[i].od; return Math.max(20000, d - Math.min(m, d * NAVYSE)); }; let D = jazda(t);
      s.stoj = null; const zd = this.zdr.get(kl); if (bol !== undefined) { t = bol; D = jazda(t); if (zd) { s.z = zd.map((q) => [q.f, q.w]); s.cak = 'hráča'; D += zd.reduce((a, q) => a + q.w, 0); } /* vlak na ceste zastaví pred nehodou, ktorá sa stala pred ním */ for (let q = 0; q < R.length; q += 3) for (const o of RES.get(R[q] >> 1) || []) if (!o.id && o.b > now - 9e6) { const a = t + D * R[q + 1] / 1000; if (a > o.a + 30000 && a < o.b && (!s.stoj || a < s.stoj.t)) s.stoj = { t: a, f: Math.max(0, a - t - 15000), w: o.b - a + 15000 }; } if (s.stoj) { D += s.stoj.w; s.cak = 'havária na trati'; } } else for (let n = 0, zm = true; zm && n < (vl ? 400 : 60); n++) {
        zm = false; const m = vl ? 1e9 : t - Z[i].od; for (let q = 0; q < R.length; q += 3) { const l = RES.get(R[q] >> 1); if (!l) continue; const sm = R[q] & 1, a = t + D * R[q + 1] / 1000, b = t + D * R[q + 2] / 1000; for (const o of l) { if (o.id === T.id || (m < 45000 && o.m < 45000)) continue; let po = 0; if (o.s === sm) { if (a < o.a + 90000 && a > o.a - 90000 || (a - o.a) * (b - o.b) < 0 || (b < o.b + 60000 && a > o.a)) po = Math.max(o.a + 90000 - a, o.b + 60000 - b); } else if (a < o.b + 20000 && b > o.a - 20000) po = o.b + 20000 - a; if (po > 0) { t += po + 1000; D = jazda(t); s.cak = o.c; zm = true; } } }
      }
      if (T.hav && bol === undefined && t > T.hav.cas) { s.cak = ''; s.od = 9e15; for (let k = i + 1; k < Z.length; k++) T.S.push({ st: Z[k].st, pr: 9e15, od: 9e15, cak: '' }); continue; } // nabúrali doň, kým stál: ostane na mieste
      if (t - r < 20000) s.cak = ''; s.od = t; if (t <= now && !zi) this.odis.set(kl, t); let pr = t + D; if (zi && zi.i === i + 1 && !zi.stoji) pr = Math.max(pr, now + zi.este); const m = vl ? 1e9 : t - Z[i].od; for (let q = 0; q < R.length; q += 3) dop(R[q] >> 1, { a: t + (pr - t) * R[q + 1] / 1000, b: t + (pr - t) * R[q + 2] / 1000, s: R[q] & 1, m, id: T.id, c: T.cislo });
      const n = Z[i + 1], od = Math.max(n.od, pr + Math.min(n.od - n.pr, MIN_STAT)) + (z[i + 1] || 0) * 1000; T.S.push({ st: n.st, pr, od, cak: '' }); if (i + 1 < Z.length - 1) vloz({ k: od - (vl ? -this.poradie(T, i + 1) : EXP[T.typ] ? 120000 : 0), T, i: i + 1, r: od, z, zi });
    }
  }
  /** vlak mimo grafikonu hľadá voľné miesto až po všetkých vlakoch z poriadku, aby žiadny nezdržal, a medzi sebou podľa toho, kedy ho pustili; úsek, na ktorý už vyšiel alebo ho vedie hráč, platí hneď */
  poradie(T, i) { return this.ziv.has(T.id) || this.odis.has(T.id * 128 + i) ? 0 : this.rad.get(T.id) || 1e13; }
  /** vlak, ktorý havaroval alebo ho odtiahol hráč */
  nehodaVlaku(T) { T.hav = null; for (const h of this.hav) if ((h.vlaky || []).includes(T.id) || (h.zrusene || []).includes(T.id)) T.hav = h; for (const [id, cas] of this.odt) if (id === T.id) T.hav = { cas, koniec: cas }; /* odtiahol ho hráč alebo ho stiahol správca, vtedy je čas dopredu a vlak ešte dôjde do stanice */ if (T.vlastny && T.vlastny.stiah) T.hav = { cas: T.vlastny.stiah, koniec: T.vlastny.stiah }; }
  // ---------------------------------------------------------------- spoločný stav zo servera premávky (server/premavka)
  /** odchýlky vlaku od poriadku v sekundách: { d: [príchod, odchod, …], c: { zastávka: na čo čaká }, s: { zastávka: [čas, úsek, čakanie] }, x: odkiaľ už nejde }; null = ide presne */
  odchylky(T) {
    const S = T.S; if (!S) return null; const o = { d: [] }; let ine = false; for (let k = 0; k < S.length; k++) { const q = S[k], Z = T.Z[k]; if (q.pr > 8e15) { o.x = Math.min(o.x ?? k - 1, k - 1); break; } const a = Math.round((q.pr - Z.pr) / 1000), b = !q.od ? 0 : q.od > 8e15 ? 0 : Math.round((q.od - Z.od) / 1000); if (q.od > 8e15) o.x = k; o.d.push(a, b); if (a || b) ine = true; if (q.cak) { (o.c = o.c || {})[k] = q.cak; ine = true; } if (q.z) { (o.z = o.z || {})[k] = q.z.map((z) => [Math.round(z[0]), Math.round(z[1])]); ine = true; } if (q.stoj) { (o.s = o.s || {})[k] = [Math.round(q.stoj.t), Math.round(q.stoj.f), Math.round(q.stoj.w)]; ine = true; } if (q.od > 8e15) break; } return ine || o.x !== undefined ? o : null;
  }
  /** prijme správu servera: cele = všetky vlaky, inak len zmenené; null pri vlaku = ide presne */
  prijmi(V, cele) { if (cele || !this.srv) this.srv = new Map(); for (const [id, o] of Object.entries(V)) if (o) this.srv.set(+id, o); else this.srv.delete(+id); this.srvT = Date.now(); this.zmena = true; }
  /** časy vlakov podľa servera; false = server mlčí alebo má hráč vlastnú nehodu vo voľnej jazde, vtedy počíta hra sama */
  zoServera(now) {
    if (!this.srv || Date.now() - this.srvT > 25000 || this.hav.some((h) => String(h.id)[0] === 'l' && h.koniec > now)) return false; this.zmena = false; this.tR = now; this.tRV = this.V;
    for (const T of this.V) { const o = this.srv.get(T.id), Z = T.Z; this.nehodaVlaku(T); T.S = Z.map((z, k) => { if (o && o.x !== undefined && k > o.x) return { st: z.st, pr: 9e15, od: 9e15, cak: '' }; const q = { st: z.st, pr: z.pr + (o ? (o.d[2 * k] || 0) * 1000 : 0), od: o && o.x === k ? 9e15 : z.od + (o ? (o.d[2 * k + 1] || 0) * 1000 : 0), cak: (o && o.c && o.c[k]) || '', stoj: null }; if (o && o.z && o.z[k]) q.z = o.z[k]; if (o && o.s && o.s[k]) q.stoj = { t: o.s[k][0], f: o.s[k][1], w: o.s[k][2] }; if (q.od <= now && q.od > 1e6) this.odis.set(T.id * 128 + k, q.od); return q; }); }
    return true;
  }
  /** raz za pár sekúnd: nové zásahy, havárie alebo meškanie vlakov, ktoré vedú hráči */
  krok(now = Date.now()) { this.dnes(now); if (this.trateNove && this.trate) { this.trateNove = 0; for (const q of this.vlastne.values()) this.trate.t[q.id % 10000] = q.R; this.zmena = true; } if (this.trate && (this.zmena || ((this.ziv.size || (this.hraciNaTrati || []).length) && now - (this.tR || 0) > 4000) || now - (this.tR || 0) > 30000)) this.riad(now); }
  /** skutočné časy so zásahmi: meškanie sa prenáša ďalej a cestou sa zmenšuje */
  /** časy bez vplyvu iných vlakov, rovnako ich počíta server (mytn_gvd) */
  zaklad(T) { const z = this.zas.get(T.id) || {}; let m = 0; return T.Z.map((s, i) => { if (i) m = Math.max(0, m - (s.pr - T.Z[i - 1].od) * NAVYSE); const pr = s.pr + m, od = Math.max(s.od, pr + Math.min(s.od - s.pr, MIN_STAT)) + (z[i] || 0) * 1000; m = od - s.od; return { st: s.st, pr, od }; }); }
  casy(T) {
    return T.S || (T.S = this.zaklad(T));
  }
  /** časy, podľa ktorých vlak v krajine naozaj ide. Poriadok má na malých zastávkach len jeden čas (príchod = odchod): vlak tam preto príde
   *  o chvíľu skôr a stojí toľko, aby sa dalo nastúpiť aj vystúpiť. Odchod sa posunie, len keď je predchádzajúci úsek príliš krátky. */
  casySkut(T) {
    const C = this.casy(T); if (T.Sk && T.Sk0 === C) return T.Sk; T.Sk0 = C; if (!S_LUDMI.has(T.typ)) return (T.Sk = C); const A = T.Sk = C.map((c) => ({ ...c })), n = A.length - 1;
    for (let i = 1; i < n; i++) { const p = A[i - 1], c = A[i], d = A[i + 1], w = c.od - c.pr; if (!(w >= 0 && w < POBYT) || c.od > 8e15 || d.pr > 8e15) continue; if (!(p.z && p.z.length) && !p.stoj) c.pr -= Math.max(0, Math.min(POBYT - w, (c.pr - p.od) * 0.22)); const k = c.od - c.pr; if (k < 45000 && !(c.z && c.z.length) && !c.stoj) c.od += Math.max(0, Math.min(45000 - k, (d.pr - c.od) * 0.2)); }
    return A;
  }
  /** dôvod náhodného meškania (includes/mimoriadnosti.php), kým ho vlak nedobehol */
  dovod(T, i) { const z = this.zas.get(T.id); if (!z || z.d === undefined) return ''; const k = +Object.keys(z).find((q) => q !== 'd'); return i >= k ? DOVODY[z.d] || '' : ''; }
  drzany(T, i) { return !!(this.zas.get(T.id) || {})[i]; }
  /** koľajové úseky pod vlakom, pre uzavretie trate pri havárii */
  useky(T, p) { const X = this.trate, i = Math.max(0, p.stoji ? p.i - 1 : p.i - 1), R = X && X.r[(X.t[T.id % 10000] || [])[i]] || [], f = p.stoji ? 1000 : p.f * 1000, o = []; for (let q = 0; q < R.length; q += 3) if (f > R[q + 1] - 60 && f < R[q + 2] + 60) o.push(R[q] >> 1); return o.slice(0, 6); }
  trat(a, b) {
    const k = a + '-' + b; let u = this.usek.get(k); if (u) return u; const g = this.d.g[k], P = [], L = [0]; let x = 0, y = 0; for (let i = 0; i < g.length; i += 2) { x += g[i]; y += g[i + 1]; P.push([x / 1e4, y / 1e4]); if (i) { const p = P[P.length - 2], q = P[P.length - 1]; L.push(L[L.length - 1] + Math.hypot((q[0] - p[0]) * KX, (q[1] - p[1]) * KY)); } }
    u = { P, L, d: L[L.length - 1] }; this.usek.set(k, u); return u;
  }
  dlzka(T, a = 0, b = T.Z.length - 1) { let d = 0; for (let i = a; i < b; i++) d += this.trat(T.Z[i].st, T.Z[i + 1].st).d; return d; }
  /** poloha vlaku: { x, y, a, v, i, stoji } alebo null, keď práve nejazdí; i = zastávka, v ktorej stojí alebo ku ktorej ide */
  poloha(T, now = Date.now()) {
    if (T.hav) { if (now > T.hav.koniec) return null; if (now > T.hav.cas) { const h = T.hav, p = (h.zrusene || []).includes(T.id) ? null : this.poloha({ ...T, hav: null }, (h.tp && h.tp[T.id]) || h.cas); return p && { ...p, v: 0, havaria: h }; } }
    const C = this.casySkut(T), n = C.length - 1; if (now < (T.vlastny ? C[0].pr : C[0].od - 240000) || now > C[n].pr + (T.vlastny ? Math.max(90000, T.Z[n].od - T.Z[n].pr) : 90000)) return null; // vlastný vlak vidno aj počas nakládky a vykládky
    let i = 0; while (i < n && now >= C[i].od) i++;
    if (i === 0 || now >= C[i].pr) { const q = i ? this.trat(C[i - 1].st, C[i].st) : this.trat(C[0].st, C[1].st), j = i ? q.P.length - 1 : 0, k = i ? j - 1 : 1, A = i ? q.P[k] : q.P[0], B = i ? q.P[j] : q.P[k]; return { x: q.P[j][0], y: q.P[j][1], a: smer(A, B), v: 0, i, stoji: true, este: C[i].od - now }; }
    // rozjazd a brzdenie po 40 s, medzi nimi stála rýchlosť
    const W = zastavenia(C[i - 1]), J = casJazdy(W, now - C[i - 1].od), q = this.trat(C[i - 1].st, C[i].st), D = (C[i].pr - C[i - 1].od - W.reduce((a, z) => a + z[1], 0)) / 1000, t = J.t / 1000, r = Math.min(40, D * 0.2), v = q.d / Math.max(1, D - r), s = t < r ? v * t * t / 2 / r : t > D - r ? q.d - v * (D - t) ** 2 / 2 / r : v * (t - r / 2), V = t < r ? v * t / r : t > D - r ? v * (D - t) / r : v;
    let k = 1; while (k < q.L.length - 1 && q.L[k] < s) k++; const f = Math.max(0, Math.min(1, (s - q.L[k - 1]) / Math.max(0.1, q.L[k] - q.L[k - 1]))), A = q.P[k - 1], B = q.P[k]; return { x: A[0] + (B[0] - A[0]) * f, y: A[1] + (B[1] - A[1]) * f, a: smer(A, B), v: V * J.k, i, stoji: false, f: q.d ? Math.max(0, Math.min(1, s / q.d)) : 0 };
  }
  meska(T, i) { const C = this.casy(T), m = (a, b) => (a > 8e15 ? 0 : Math.round((a - b) / 60000)); /* 9e15 = už nepôjde, to nie je meškanie */ return Math.max(0, m(C[i].pr, T.Z[i].pr), m(C[i].od, T.Z[i].od)); }
  /** vlak ostal stáť v zastávke i a ďalej nepôjde (havária alebo ho odtiahol hráč) */
  nejde(T, i) { return i < T.Z.length - 1 && this.casy(T)[i].od > 8e15; }
  /** odchody zo stanice v najbližšom čase */
  odchody(st, od, po) { const o = []; for (const T of this.dnes()) { const C = this.casy(T); for (let i = 0; i < C.length - 1; i++) if (C[i].st === st && C[i].od >= od && C[i].od <= po) { o.push({ T, i, od: C[i].od }); break; } } return o.sort((a, b) => a.od - b.od); }
  /** rozpis pre hráča od zastávky i: aj stanice, ktorými vlak iba prejde */
  rozpis(T, i0, g, i1 = T.Z.length - 1) {
    const C = this.casy(T), B = [{ st: C[i0].st, d: 0, pr: C[i0].pr, od: C[i0].od, zast: true, stav: 'stoji', gi: i0 }]; let k = -1, d = 0;
    for (let i = i0 + 1; i <= i1; i++) {
      const a = C[i - 1], b = C[i], P = [1, 0].map((s) => cestaStanic(g, a.st * 2 + s, b.st)).filter(Boolean).sort((x, y) => x[x.length - 1].d - y[y.length - 1].d); let p = P[0]; const rov = k >= 0 && P.find((q) => q[0].k === k); if (rov && rov[rov.length - 1].d < p[p.length - 1].d * 1.3) p = rov;
      if (!p) p = [{ k: a.st * 2, d: 0 }, { k: b.st * 2, d: this.trat(a.st, b.st).d }]; if (k >= 0 && p[0].k !== k) B[B.length - 1].uvrat = true; if (k < 0) B[0].k = p[0].k; const L = p[p.length - 1].d;
      p.slice(1).forEach((q, j, A) => { const kon = j === A.length - 1, t = a.od + (b.pr - a.od) * q.d / L; B.push({ st: q.k >> 1, k: q.k, d: d + q.d, pr: kon ? b.pr : t, od: kon ? b.od : t, zast: kon, stav: '', ...(kon ? { gi: i } : {}) }); }); d += L; k = p[p.length - 1].k;
    }
    return { cislo: T.cislo, nazov: T.nazov, druh: { osobak: 'Os', naklad: 'Pn', servis: 'Sl' }[druhMisie(T)] || 'R', body: B, i: 1, ciel: B[B.length - 1].st, gvd: T.id, gdo: i1 };
  }
}
const DOVODY = ['dlhší výstup a nástup cestujúcich', 'čakanie na prestupujúcich', 'porucha dverí', 'kontrola súpravy', 'porucha rušňa', 'porucha zabezpečovacieho zariadenia', 'výmena rušňa', 'mimoriadna udalosť vo vlaku'];
const EXP = { R: 1, Ex: 1, EC: 1, IC: 1, SC: 1, RJ: 1, rj: 1, rjx: 1, EN: 1, LE: 1, RRR: 1 };
const smer = (A, B) => Math.atan2(-(B[0] - A[0]) * KX, (B[1] - A[1]) * KY);
export const druhMisie = (T) => (TYP[T.typ] || ['osobak'])[0];
