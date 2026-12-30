// Posun vo dvojici: výhybkár (vlastní podiel v stanici) stavia cestu na pláne stanice, posunovač vedie rušeň, pripája a odstavuje vozne.
// Úlohy sú v assets/posun-dvaja.json, poradie krokov a odmenu stráži server (includes/posun-dvaja.php). Hľadanie cesty, pokyny a vozne sú zo src/posun.js, plán zo src/plan.js.
import { Posun } from './posun.js';
import { PlanStanice } from './plan.js';
import { slova } from './navod-nakladky.js';
import { suma } from './misie.js';
import { VAGONY } from './modely/vagony/index.js';
import { dotyk } from './telefon.js';
import { historiaHtml, historiaVideo } from './miesto-historia.js';

export const PD_STANICE = ['Ružomberok', 'Varín', 'Podbrezová', 'Haniska pri Košiciach', 'Vrútky nákladná stanica', 'Čierna nad Tisou'];
const PYTAJ = 2000, NARAZ = 8, BEZ_CESTY = 25, dl = (V) => V.reduce((a, v) => a + ((VAGONY[v].roz || {}).len || 24.5), 0), vz = (n) => (n === 1 ? '1 vozeň' : n < 5 ? n + ' vozne' : n + ' vozňov');

/** kde stoja vozne po i dokončených krokoch: { kolaje: Map hrana → { voz, p = prázdne }, vlak: vozne pri rušni od rušňa } */
export function rozlozenie(S, K, i) {
  const G = new Map(S.map((q) => [q.e, { voz: q.voz.slice(), p: q.p }])); let V = [], P = 0;
  for (const k of K.slice(0, i)) if (k.a === 'vezmi') { const q = G.get(k.e); if (!q) continue; V = V.concat(q.voz); P = q.p; G.delete(k.e); } else G.set(k.e, { voz: V.splice(V.length - k.n).reverse(), p: P });
  return { kolaje: G, vlak: V };
}
const treba = (net, sw) => sw.map(([key, i]) => [key, (net.links.get(key) || [])[i] >> 1]).filter(([key]) => (net.links.get(key) || []).length > 1);

/** rušeň posunovača: obyčajný posun, a keď má this.pd, tak posun vo dvojici, v ktorom výhybky stavia druhý hráč */
export class PosunDvaja extends Posun {
  constructor(h) { const r = h.rucna; h.rucna = () => !!this.pd || r(); super(h); this.pd = null; this.kLoz = []; this.el.addEventListener('click', (e) => { const b = e.target.closest('[data-pd]'); if (!b) return; b.blur(); if (b.dataset.pd === 'cesta') this.ziadaj(); else this.dv.koniec(b); }); }
  /** nový stav zo servera; vozne sa rozložia len pri začiatku (nanovo) */
  stavPd(d, nanovo) {
    const bol = this.pd; this.pd = d; if (!d) { if (bol) { super.zrus(); this.kLoz = []; } return; }
    if (nanovo) { const { spr } = this.h; for (const o of spr.vsetky) if (String(o.id)[0] === 'm') spr.zmaz(o.id); spr.nech = false; spr.plny = 0; this.kLoz = [...rozlozenie(d.S, d.K, d.i).kolaje]; }
    if (!bol || bol.r !== d.r || nanovo) { this.draha = this.t = 0; if (d.f === 2 && d.c) for (const [k, e] of d.c) { const i = (this.h.net.links.get(k) || []).findIndex((x) => x >> 1 === e); if (i >= 0) this.h.net.state.set(k, i); } }
    if (!this.u || !bol || bol.i !== d.i || nanovo) this.u = { nazov: d.n, pd: 1, kroky: d.K.slice(0, d.i + 1).map((k) => (k.a === 'vezmi' ? { vezmi: k.e, n: k.n } : { odstav: k.e, n: k.n })), sady: [], i: d.i, t: 0, narazy: 0, spoje: 0, bolo: this.h.vlak.voz.length, stanica: d.st };
  }
  start(...a) { if (this.pd) { this.h.toast('Najprv dokonči alebo ukonči posun vo dvojici.', 'bad'); return false; } return super.start(...a); }
  zrus() { if (!this.pd) super.zrus(); }
  uloz() { return this.pd ? null : super.uloz(); }
  prihlas() { return this.pd ? undefined : super.prihlas(); }
  odmena() { return this.pd ? this.hotovo() : super.odmena(); }
  zaver() { if (!this.pd) return super.zaver(); this.vypis('Krok je hotový', 'Hlásim to výhybkárovi…'); }
  naraz(kmh) { if (!this.pd) return super.naraz(kmh); if (kmh > NARAZ) this.dv.chyba('naraz'); }
  /** správa, pri ktorej musí vlak stáť: server pozná polohu z posledného spojenia, preto ju najprv dostane a pri odmietnutí sa skúsi znova */
  async posliStojac(b, n = 4) { for (;;) { await this.dv.h.on().sync(); try { return await this.dv.posli(b); } catch (e) { if (!/^Najprv zastav/.test(e.message) || !--n) throw e; await new Promise((r) => setTimeout(r, 900)); } } }
  async hotovo() { const d = this.pd; for (let n = 0; n < 60 && this.pd && this.pd.id === d.id && this.pd.i === d.i; n++) { try { return await this.posliStojac({ akcia: 'pdkrok', i: d.i }); } catch (e) { if (n && this.pd && this.pd.i === d.i) this.vypis('Krok je hotový', this.h.esc(e.message)); await new Promise((r) => setTimeout(r, 3000)); } } }
  async ziadaj() { if (!this.r || this.ide) return; this.ide = 1; const sw = treba(this.h.net, this.r.sw); try { await this.posliStojac({ akcia: 'pdziadaj', i: this.pd.i, sw }); this.h.snd.radio(0.6); } catch (e) { this.h.toast(this.h.esc(e.message), 'bad'); } this.ide = 0; }
  /** postavená cesta nestačí: nie je vypýtaná alebo niektorá výhybka vedie inam */
  get bezCesty() { const { net } = this.h; return this.pd.f !== 2 || this.r.sw.some(([key, i]) => (net.links.get(key) || []).length > 1 && (net.state.get(key) || 0) !== i); }
  krok(dt) {
    const d = this.pd; if (!d) return super.krok(dt); const { S, net, spr } = this.h; if (!S.run || S.online || !S.plne || S.sleduj) { this.el.hidden = true; return; } if (S.havaria) return this.dv.chyba('kolaj'); if (!this.u) return;
    if (this.kLoz.length) { this.kLoz = this.kLoz.filter(([e, q]) => !this.poloz(e, q)); if (this.kLoz.length) { if ((this.cakam = (this.cakam || 0) + dt) > 0.5) { this.cakam = 0; this.vypis('Príprava', 'Vozne sa pripravujú na koľaje…'); } return; } spr.nech = false; }
    if (d.f !== 2) { this.draha = (this.draha || 0) + Math.abs(S.v) * dt; if (this.draha > BEZ_CESTY) return this.dv.chyba('cesta'); } if (d.do && Date.now() > d.do) return this.dv.chyba('cas');
    this.u.gen = net.gen; if (this.t <= dt) this.r = null; super.krok(dt); // pokyn sa počíta každých 0,4 s, dovtedy platí posledný
  }
  /** postaví vozne na stred koľaje; prvý je na strane, z ktorej sa na koľaj dá prísť */
  poloz(e, q) { const { net, spr } = this.h, E = net.edges[e]; if (!E) return false; const d = (net.links.get(e * 2 + 1) || []).length ? 1 : -1; return spr.postav('m' + ++spr.n, { voz: q.voz, nl: q.p ? '0'.repeat(q.voz.length) : '', P: [[e, d]], e, s: E.len / 2 + d * dl(q.voz) / 2, d }); }
  pokyn(a, q) {
    const d = this.pd; if (!d) return super.pokyn(a, q); const k = d.K[d.i], stoji = Math.abs(this.h.S.v) < 0.05; let tl = '';
    if (this.r && this.bezCesty) { if (d.f === 1) q = stoji ? { t: 'Stoj a počkaj.', p: `Výhybkár ${d.meno} ti stavia cestu.` } : { t: `Zastav: ${slova(dotyk).brzdi}.`, p: 'Cesta ešte nie je postavená.', zle: 1 }; else if (!stoji) q = { t: `Zastav: ${slova(dotyk).brzdi}.`, p: 'Ďalej potrebuješ novú cestu.', zle: 1 }; else { q = { t: 'Vypýtaj si cestu tlačidlom.', p: k.a === 'vezmi' ? 'Výhybkár ti postaví cestu k vozňom.' : 'Výhybkár ti postaví cestu na vyznačenú koľaj.' }; tl = '<button type="button" class="main" data-pd="cesta">Vypýtať cestu</button>'; } }
    this.tl = tl; super.pokyn(k.t + ` (${vz(k.n)})`, q); this.tl = '';
  }
  vypis(a, b, koniec, O, tr) {
    if (!this.pd) return super.vypis(a, b, koniec, O, tr); if (!tr) this.el.classList.remove('zle'); const d = this.pd, e = this.h.esc, zost = d.do ? Math.max(0, Math.ceil((d.do - Date.now()) / 1000)) : -1;
    const t = `<small>${e(d.n)} · krok ${d.i + 1} z ${d.z} · výhybkár ${e(d.meno)}</small><b>${e(a)}</b><p>${tr ? '<span class="tz">Teraz:</span> ' : ''}${this.h.klavesy(b)}</p>${zost >= 0 ? `<p>Koľaj musí byť voľná do <b>${Math.floor(zost / 60)}:${String(zost % 60).padStart(2, '0')}</b>.</p>` : ''}<div>${this.tl || ''}<button type="button" data-pd="koniec">Ukončiť posun</button></div>`;
    if (t !== this.txt || this.el.hidden) { this.txt = t; this.el.innerHTML = t; } if (!this.el.isConnected) this.h.app.append(this.el); this.el.hidden = false;
  }
}

/** koľajový plán pre výhybkára: vlastné výhybky, nič neposiela serveru premávky */
class PlanPosunu extends PlanStanice {
  constructor(h, rod) { const o = { cfg: { id: -1 }, hraci: [], graf: null, rezim: '', h: { net: h.net, esc: h.esc, toast: h.toast, snd: h.snd }, kol: { vyh: new Map(), vsetky: [], obch: { mam: new Map() }, stanica() {}, kto: () => 'posunovač', prestavVyh() {} }, meno: () => h.st, zabrate: () => new Set(), kresli() {}, O: () => ({ parentNode: rod }) }; super(o); this.p = h; this.pd = null; }
  html() { super.html(); this.q('.ph').remove(); this.q('.pl').remove(); this.q('.pc').remove(); const b = document.createElement('b'), i = document.createElement('i'); b.hidden = i.hidden = true; this.el.append(b, i); }
  lista() {} popis() {} strazca() {}
  hrTu() { return (this.pd && this.pd.tu) || []; }
  vlaky() { this.AV = []; const T = this.hrTu(); return T.length ? [{ kto: 'posunovač', hrac: 1, z: T.map(([e]) => [e, 1]) }] : []; }
  /** kam teraz vedie výhybka */
  vedie(key) { const l = this.N.links.get(key) || [], c = this.o.kol.vyh.get(key); return l.some((q) => q >> 1 === c) ? c : l[0] >> 1; }
  zle() { const d = this.pd; return !this.N || !d || d.f !== 1 ? [] : d.c.filter(([k, e]) => (this.N.links.get(k) || []).length && this.vedie(k) !== e); }
  prehod(key) {
    const d = this.pd, { toast, snd } = this.o.h; if (!d || d.f !== 1) return toast(d && d.f === 2 ? 'Cesta je zamknutá, kým po nej ide posunovač.' : 'Počkaj, kým si posunovač vypýta cestu.');
    const l = this.N.links.get(key), T = new Set(this.hrTu().map(([e]) => e)); if (T.has(key >> 1) && l.some((q) => T.has(q >> 1))) { if (this.varoval === key) return this.p.chyba('vyh'); this.varoval = key; return toast('<b>Na tejto výhybke stojí vlak!</b> Keby si ju prestavil, vykoľají sa a misia sa skončí.', 'bad'); }
    this.varoval = 0; const i = l.findIndex((q) => q >> 1 === this.vedie(key)); this.o.kol.vyh.set(key, l[(i + 1) % l.length] >> 1); snd.click(0.6); this.kresli(); this.p.zmena();
  }
  klik(e) { if (!this.D) return; const r = this.cv.getBoundingClientRect(), X = e.clientX - r.left, Y = e.clientY - r.top, zl = new Set(this.zle().map(([k]) => k)); let b = null, m = e.pointerType === 'touch' ? 26 : 15; for (const v of this.D.V) { const [x, y] = this.px(v.q), d = Math.hypot(x - X, y - Y) - (zl.has(v.key) ? 6 : 0); if (d < m) { m = d; b = v; } } if (b) this.prehod(b.key); }
  /** priblíži na koľaje misie a cestu, ktorú práve treba postaviť */
  zameraj() {
    const D = this.D, d = this.pd; if (!D || !d) return; const E = new Set([d.krok.e, ...d.c.map((q) => q[1]), ...this.hrTu().map((q) => q[0])]), Q = D.K.filter((k) => E.has(k.e)).flatMap((k) => k.P.filter((q) => q && Math.abs(q[0]) < 1500)).concat(D.V.filter((v) => d.c.some((c) => c[0] === v.key)).map((v) => v.q)); if (!Q.length) return;
    const U = Q.map((q) => this.pozdlz(D, q[0])), a = Math.min(...U), b = Math.max(...U), w = this.cv.clientWidth, h = this.cv.clientHeight; this.z = Math.max(1, Math.min(8, 1.7 / Math.max(0.05, b - a))); this.x = -(a + b) / 2 * w / 2 * this.z; this.y = 0; const Y = Q.map((q) => this.px(q)[1]); this.y = h / 2 - (Math.min(...Y) + Math.max(...Y)) / 2;
  }
  kresli() {
    super.kresli(); const D = this.D, d = this.pd; if (!D || !d || !this.otvoreny) return; const g = this.cv.getContext('2d'), N = D.N, H = new Map(D.K.map((k) => [k.e, k.P]));
    const ciara = (P, f, w, dash) => { g.strokeStyle = f; g.lineWidth = w; g.setLineDash(dash || []); g.beginPath(); let c = 0; for (const q of P) { if (!q) { c = 0; continue; } const [x, y] = this.px(q); if (c) g.lineTo(x, y); else g.moveTo(x, y); c = 1; } g.stroke(); g.setLineDash([]); };
    const usek = (e, a, b) => { const E = N.edges[e], P = []; if (!E) return P; const n = Math.max(1, Math.ceil(Math.abs(b - a) / 10)); for (let i = 0; i <= n; i++) { const p = N.at(e, a + (b - a) * i / n); P.push(this.bod(D, p.x, p.z)); } return P; }, napis = (t, x, y, f, c = '#10150f') => { g.font = '700 14px "Segoe UI", system-ui, sans-serif'; const W = g.measureText(t).width / 2 + 8; x = Math.max(W + 4, Math.min(this.cv.clientWidth - W - 4, x)); y = Math.max(14, Math.min(this.cv.clientHeight - 14, y)); g.fillStyle = f; g.beginPath(); g.roundRect(x - W, y - 12, 2 * W, 24, 6); g.fill(); g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); };
    const N2 = [], str = (P) => { const Q = P.filter(Boolean); return Q.length ? this.px(Q[Q.length >> 1]) : null; };
    if (H.has(d.krok.e)) { ciara(H.get(d.krok.e), '#4cc3ff', 7); const c = str(H.get(d.krok.e)); if (c) N2.push([d.krok.a === 'vezmi' ? 'Sem k vozňom' : 'Sem odstaviť', c[0], c[1] + 26, '#4cc3ff']); }
    if (d.f) for (const [, e] of d.c) if (H.has(e) && e !== d.krok.e) ciara(H.get(e), d.f === 2 ? '#35e05a' : '#fff45c', 5, d.f === 2 ? null : [10, 7]);
    for (const [e, q] of rozlozenie(d.S, d.K, d.i).kolaje) { const E = N.edges[e]; if (!E) continue; const L = dl(q.voz) / 2, P = usek(e, Math.max(0, E.len / 2 - L), Math.min(E.len, E.len / 2 + L)); ciara(P, '#0a0d0c', 14); ciara(P, '#d99a5b', 10); const c = str(P); if (c) N2.push([vz(q.voz.length), c[0], c[1] - 24, '#d99a5b']); }
    const T = this.hrTu(); if (T.length) { const P = []; T.forEach(([e, s], i) => { const E = N.edges[e]; if (!E) return; if (T.length === 2 && T[0][0] === T[1][0]) { if (!i) P.push(...usek(e, s, T[1][1])); return; } const n = T[i + 1] || T[i - 1], von = n && (N.links.get(e * 2 + 1) || []).some((q) => q >> 1 === n[0]); if (!i) P.push(...usek(e, s, von ? E.len : 0)); else if (i === T.length - 1) P.push(...usek(e, von ? E.len : 0, s)); else { const v = (N.links.get(e * 2 + 1) || []).some((q) => q >> 1 === n[0]); P.push(...usek(e, v ? 0 : E.len, v ? E.len : 0)); } }); ciara(P, '#0a0d0c', 16); ciara(P, '#ffffff', 12); const c = str(P); if (c) N2.push([d.meno, c[0], c[1] - 26, '#ffffff']); }
    for (const v of D.V) { const q = d.f && d.c.find((c) => c[0] === v.key); if (!q) continue; const [x, y] = this.px(v.q), ok = this.vedie(v.key) === q[1]; g.beginPath(); g.arc(x, y, 13, 0, 7); g.strokeStyle = ok ? '#35e05a' : '#fff45c'; g.lineWidth = 4; g.stroke(); if (!ok) { g.fillStyle = 'rgba(255,244,92,.35)'; g.fill(); } }
    const B = []; for (const [t, x, y, f] of N2) { let v = y; while (B.some((b) => Math.abs(b[0] - x) < 110 && Math.abs(b[1] - v) < 26)) v += y < this.cv.clientHeight / 2 ? 27 : -27; B.push([x, v]); napis(t, x, v, f); }
  }
}

/** riadi celú misiu: pozvánky, spojenie so serverom, obrazovku výhybkára, ponuku a kartu s odmenou */
export class PosunMisia {
  /** h = { app, S, net, esc, toast, snd, store, api(telo), on() → Online, posun = PosunDvaja, priprav(stanica, vozne) → Promise, profil(p), stavby(), vycvik() } */
  constructor(h) { this.h = h; this.d = null; h.posun.dv = this; const E = (this.el = document.createElement('div')); E.className = 'mt-pdv'; E.hidden = true; h.app.append(E); E.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) this[b.dataset.v](b); }); if (h.store.get('pd', 0)) setTimeout(() => this.pytaj(), 4000); }
  // ------------------------------------------------------------ spojenie
  async posli(b) { const id = this.d && this.d.id, r = await this.h.api({ ...b, ...(id ? { id } : {}) }); if (r.pd !== undefined) this.stav(r.pd); if (r.hotovo) { if (r.profil) this.h.profil(r.profil); this.odmena(r.hotovo); } return r; }
  async pytaj() {
    if (this.bezi) return; this.bezi = 1; const d0 = this.d, p = this.h.posun, tu = d0 && d0.posunovac && this.h.S.run && p.u ? this.kde() : undefined; try { const r = await this.h.api({ akcia: 'pdstav', ...(tu ? { tu } : {}) }); if (this.d === d0 || !this.d || (r.pd && r.pd.id === this.d.id)) this.stav(r.pd); this.vyp = 0; } catch (e) { this.vyp = (this.vyp || 0) + 1; if (this.vyp === 3) this.h.toast('Spojenie s druhým hráčom vypadlo, skúšam znova.', 'bad'); } this.bezi = 0;
    clearTimeout(this.tk); if (this.d) this.tk = setTimeout(() => this.pytaj(), PYTAJ);
  }
  /** koľaje pod vlakom posunovača od konca po čelo; pri krajných je aj miesto v metroch */
  kde() { const v = this.h.posun.vlak(), f = v.flip, a = v.celo[-f].l, b = v.celo[f].l, P = v.P.map((q) => q.e), i = P.indexOf(a.e), j = P.lastIndexOf(b.e), M = i >= 0 && j >= i ? P.slice(i, j + 1) : a.e === b.e ? [a.e] : [a.e, b.e]; return M.length === 1 ? [[a.e, Math.round(a.s)], [b.e, Math.round(b.s)]] : M.map((e, n) => [e, !n ? Math.round(a.s) : n === M.length - 1 ? Math.round(b.s) : -1]); }
  stav(d) {
    const bol = this.d; if (d && bol && bol.id === d.id && d.r < bol.r) return; if (d) { const k = (d.krok = d.K[d.i]); d.do = k && k.do ? (bol && bol.id === d.id && bol.i === d.i && bol.do) || Date.now() + k.do * 1000 - d.ide : 0; } this.d = d; this.h.store.set('pd', d ? 1 : 0);
    if (!d) { this.h.posun.stavPd(null); if (bol) { this.posl = bol; if (!this.karta) { this.zavri(); this.h.on().sync(); } } return; } /* prečo sa misia skončila, povie správa */ if (!bol) this.karta = 0;
    if (d.posunovac) { const p = this.h.posun, { S, spr, vlak } = { S: this.h.S, spr: p.h.spr, vlak: p.h.vlak }; if (this.star) return; if (S.run && S.plne && !S.online && (p.pd || vlak.voz.length || spr.vsetky.some((o) => String(o.id)[0] === 'm'))) { p.stavPd(d); if (this.navrat) this.zavri(); } else if (!this.navrat) this.vratSa(); }
    else this.vyhybkar(!bol || bol.id !== d.id || bol.i !== d.i || bol.f !== d.f); if (!bol || bol.id !== d.id) { clearTimeout(this.tk); this.tk = setTimeout(() => this.pytaj(), PYTAJ); }
  }
  async chyba(typ) { if (this.pada || !this.d) return; this.pada = 1; const d = this.d; try { const r = await this.posli({ akcia: 'pdchyba', typ }); this.neuspech(r.preco, d); } catch (e) { this.h.toast(this.h.esc(e.message), 'bad'); } this.pada = 0; }
  async koniec(b) { if (b && !b.dataset.iste) { b.dataset.iste = 1; b.textContent = 'Naozaj ukončiť?'; return; } try { await this.posli({ akcia: 'pdkoniec' }); this.h.toast('Posun vo dvojici sa skončil.'); } catch (e) { this.stav(null); } this.zavri(); }
  // ------------------------------------------------------------ posunovač
  async start(d) { this.star = 1; this.zavri(); try { await this.h.priprav(d.st, rozlozenie(d.S, d.K, d.i).vlak); this.star = 0; if (this.d && this.h.S.run) { this.h.posun.stavPd(this.d, 1); if (!this.d.i) this.h.toast(`<b>${this.h.esc(d.n)}</b>. Cestu ti stavia ${this.h.esc(d.meno)}, pokyny máš vľavo.`, 'ok'); } } finally { this.star = 0; } }
  vratSa() { const d = this.d, e = this.h.esc; this.okno(`<h2>${e(d.n)}</h2><p>Máš rozohraný posun vo dvojici v stanici ${e(d.st)}, krok ${d.i + 1} z ${d.z}. Hráč ${e(d.meno)} na teba čaká.</p><div class="tl2"><button class="main" data-v="pokracuj">Pokračovať</button><button data-v="koniec">Ukončiť posun</button></div>`); this.navrat = 1; }
  pokracuj() { if (this.d) this.start(this.d); }
  // ------------------------------------------------------------ výhybkár
  async vyhybkar(nove) {
    const E = this.el, h = this.h, d = this.d; if (!this.plan || this.plan.st !== this.stI(d.st) || this.druh !== 'vyh') {
      this.druh = 'vyh'; this.navrat = 0; E.hidden = false; E.classList.add('vyh'); E.innerHTML = '<div class="pv-h"><div><small></small><h2></h2></div><button data-v="koniec">Ukončiť posun</button></div><div class="pv-t" aria-live="polite"></div><div class="pv-p"></div><div class="pv-k"></div>'; const st = this.stI(d.st), P = (this.plan = new PlanPosunu({ net: h.net, esc: h.esc, toast: h.toast, snd: h.snd, st: d.st, chyba: (t) => this.chyba(t), zmena: () => this.vyhText() }, E.querySelector('.pv-p'))); P.pd = d; await P.otvor(st); if (this.plan !== P || !this.d) return; P.pd = this.d; P.zameraj(); P.kresli(); return this.vyhText();
    }
    this.plan.pd = d; if (nove) { this.plan.zameraj(); if (d.f === 1) h.snd.radio(0.7); else h.snd.beep(990, 0.12); } this.plan.kresli(); this.vyhText();
  }
  stI(n) { return this.h.net.stations.findIndex((s) => s.name === n); }
  vyhText() {
    const d = this.d, E = this.el, e = this.h.esc; if (!d || this.druh !== 'vyh') return; E.querySelector('h2').textContent = d.n; E.querySelector('small').textContent = `${d.st} · posunuje ${d.meno} · odmena ${suma(d.eur)}`; const zl = this.plan.zle(), n = zl.length, vid = new Set(this.plan.D ? this.plan.D.V.map((v) => v.key) : []), mimo = this.plan.D ? zl.filter(([k]) => !vid.has(k)) : [], zost = d.do ? Math.max(0, Math.ceil((d.do - Date.now()) / 1000)) : -1;
    const t = !this.plan.D ? 'Načítavam koľaje…' : d.f === 1 ? (n ? `Ťukni na ${n === 1 ? 'žlto označenú výhybku' : `žlto označené výhybky, ostáva ${n}`}.` : 'Všetky výhybky vedú správne. Potvrď cestu.') : d.f === 2 ? `Počkaj, ${e(d.meno)} ide po postavenej ceste.` : `Počkaj, ${e(d.meno)} si vypýta cestu.`;
    const H = `<p><b>Teraz:</b> ${t}</p>${zost >= 0 ? `<p class="cas">Koľaj musí byť voľná do <b>${Math.floor(zost / 60)}:${String(zost % 60).padStart(2, '0')}</b></p>` : ''}${mimo.map(([k], i) => `<button data-v="mimo" data-k="${k}">Prestaviť vzdialenú výhybku ${i + 1}</button>`).join('')}${d.f === 1 && this.plan.D ? `<button class="main" data-v="cesta"${n ? ' disabled' : ''}>Cesta je postavená</button>` : ''}`, T = E.querySelector('.pv-t'); if (T.innerHTML !== H && this.HT !== H) { this.HT = H; T.innerHTML = H; } T.dataset.f = d.f;
    const K = d.K.map((k, i) => `<li class="${i < d.i ? 'hot' : i === d.i ? 'ter' : ''}">${e(k.t)} <small>${vz(k.n)}</small></li>`).join(''), L = E.querySelector('.pv-k'); if (this.HK !== K || !L.firstChild) { this.HK = K; L.innerHTML = `<ol>${K}</ol>`; const a = L.querySelector('.ter'); if (a) L.scrollLeft = a.offsetLeft - 20; }
  }
  mimo(b) { this.plan.prehod(+b.dataset.k); }
  async cesta(b) { b.disabled = true; const P = this.plan; try { await this.posli({ akcia: 'pdcesta', i: this.d.i, sw: this.d.c.map(([k]) => [k, P.vedie(k)]) }); } catch (e) { this.h.toast(this.h.esc(e.message), 'bad'); this.HT = ''; this.vyhText(); } }
  // ------------------------------------------------------------ ponuka a pozvánka
  okno(H) { const E = this.el; if (this.plan) { this.plan.skry(); this.plan = null; } this.druh = 'okno'; this.navrat = 0; E.classList.remove('vyh'); E.innerHTML = `<div class="pv-o">${H}</div>`; E.hidden = false; }
  zavri() { if (this.plan) { this.plan.skry(); this.plan = null; } this.druh = ''; this.navrat = 0; this.karta = 0; this.el.hidden = true; this.el.innerHTML = ''; this.HT = this.HK = ''; }
  /** okno s misiami; st = predvolená stanica, komu = predvolený hráč */
  async ponuka(st, komu) {
    const h = this.h; if (this.d) return this.h.toast('Posun vo dvojici už hráš.'); this.st = st || ''; this.komu = komu || 0; this.okno('<p>Načítavam misie…</p>'); try { const [r] = await Promise.all([h.api({ akcia: 'pdzoznam' }), h.on().sync()]); this.M = r.misie; if (!this.M.some((m) => m.st === this.st && m.moja)) this.st = (this.M.find((m) => m.moja && !m.dnes) || this.M.find((m) => m.moja) || { st: this.st }).st; this.ponukaKresli(); } catch (e) { this.okno(`<h2>Posun vo dvojici</h2><p>${h.esc(e.message)}</p><div class="tl2"><button data-v="zavri">Zavrieť</button></div>`); }
  }
  hraci() { const o = this.h.on(); return [...o.hraci, ...(o.bv || [])].filter((q, i, L) => q.id !== o.cfg.id && L.findIndex((x) => x.id === q.id) === i); /* bv = hráči v menu */ }
  ponukaKresli() {
    const e = this.h.esc, H = this.hraci(), m = this.M.find((q) => q.st === this.st && q.moja), ho = H.find((q) => q.id === this.komu), jeden = !this.M.some((q) => q.moja);
    const teraz = jeden ? 'Kúp si aspoň 1 % niektorej z týchto staníc. Bez podielu ťa môže pozvať jej majiteľ.' : !m ? 'Vyber svoju stanicu.' : m.dnes ? 'Odmenu z tejto stanice si dnes už dostal. Vyber inú alebo príď zajtra.' : !H.length ? 'Teraz nie je v hre nikto ďalší. Skús to, keď sa pripojí iný hráč.' : !ho ? 'Vyber hráča, ktorý bude posunovať.' : 'Pošli pozvánku.';
    this.okno(`<div class="pv-h"><h2>Posun vo dvojici</h2><button data-v="zavri">Zavrieť</button></div><p>Majiteľ stanice je výhybkár a stavia cestu, druhý hráč je posunovač a vedie rušeň. Odmenu dostane každý z vás.</p><p class="pv-z"><b>Teraz:</b> ${teraz}</p><ul class="pv-m">${this.M.map((q) => `<li><button data-v="vyberSt" data-st="${e(q.st)}" aria-pressed="${q === m}"${q.moja ? '' : ' class="cudzia"'}><b>${e(q.n)}</b><span>${e(q.st)}, ${q.kroky} ${q.kroky < 5 ? 'kroky' : 'krokov'}</span><small>${e(q.t)}</small><em>${suma(q.eur)}</em><i>${q.dnes ? 'Dnes hotové' : q.moja ? 'Tvoja stanica' : 'Kúpiť podiel'}</i></button></li>`).join('')}</ul>${jeden ? '' : this.kurzHtml(this.M[0], 0)}${!jeden && H.length ? `<h3>Koho pozveš?</h3><div class="pv-l">${H.slice(0, 40).map((q) => `<button data-v="vyberKomu" data-id="${q.id}" aria-pressed="${q.id === this.komu}">${e(q.meno)}</button>`).join('')}</div>` : ''}${m ? historiaHtml('pd:' + m.st, e) : ''}<div class="tl2">${jeden ? '<button class="main" data-v="stavby">Pozrieť podiely</button>' : `<button class="main" data-v="pozvi"${m && !m.dnes && ho ? '' : ' disabled'}>Pozvať${ho ? ' hráča ' + e(ho.meno) : ''}</button>`}</div>`); historiaVideo(this.el);
  }
  /** koľko by hráč dostal s kurzom; r = { kurz, eurk }, p = je posunovač */
  kurzHtml(r, p, su) { return r.kurz ? `<p class="pv-c">Máš ${p ? 'kurz rušňovodiča' : 'kurz výpravcu'}, preto dostaneš dvojnásobok.</p>` : `<p class="pv-c">S ${p ? 'kurzom rušňovodiča' : 'kurzom výpravcu'} dostaneš ${su ? `<b>${suma(r.eurk)}</b>, teda dvojnásobok` : 'dvojnásobnú odmenu'}. <button data-v="vycvik">Otvoriť Výcvik</button></p>`; }
  vyberSt(b) { const m = this.M.find((q) => q.st === b.dataset.st); if (!m.moja) return this.stavby(m.st); this.st = m.st; this.ponukaKresli(); }
  vyberKomu(b) { this.komu = +b.dataset.id; this.ponukaKresli(); }
  stavby(st) { this.zavri(); this.h.stavby(typeof st === 'string' ? st : ''); }
  vycvik() { this.zavri(); this.h.vycvik(); }
  async pozvi() {
    const { S, esc, toast } = this.h; if (S.run && !S.sleduj) return toast('Najprv ukonči svoju jazdu. Výhybkár pracuje pri pláne stanice.', 'bad'); const komu = this.komu, st = this.st, q = this.hraci().find((x) => x.id === komu), meno = q ? q.meno : this.menoP || ''; this.menoP = meno;
    try { await this.h.api({ akcia: 'pdpozvi', komu, st }); } catch (e) { return toast(esc(e.message), 'bad'); } this.okno(`<h2>Pozvánka odišla</h2><p>Čakáš na odpoveď hráča ${esc(meno)}. Keď ju prijme, otvorí sa ti plán stanice ${esc(st)}.</p><div class="tl2"><button data-v="zavri">Zavrieť</button></div>`); this.cakaj();
  }
  /** kým sa čaká na odpoveď, hra sa pýta servera aj mimo mapy */
  cakaj() { let n = 0; clearInterval(this.tc); this.tc = setInterval(() => { if (this.d || ++n > 100) return clearInterval(this.tc); this.h.on().sync(); }, 3000); }
  /** správy pd… od druhého hráča; vráti true, keď správa patrí sem */
  sprava(m) {
    if (!/^pd/.test(m.typ)) return false; const { esc, toast, snd, S } = this.h, kto = m.meno;
    if (m.typ === 'pdpozvi') { snd.radio(0.7); const nie = () => this.h.api({ akcia: 'pdnie', pozvanka: m.id }).catch(() => {}); this.h.on().radio(kto, `Poď mi posunovať do stanice ${m.text}. Ja ti budem stavať cestu, ty povedieš rušeň a pripájaš vozne. Odmenu dostaneme obaja.`, () => { if (S.run && S.online) { toast('Najprv dokonči svoju jazdu. Potom si vypýtaj pozvánku znova.', 'bad'); return nie(); } this.prijmi(m); }, nie, ['Idem posunovať', 'Odmietnuť', 'Idem na to.', 'Teraz nemôžem.']); }
    else if (m.typ === 'pdano') { clearInterval(this.tc); snd.beep(990, 0.2); toast(`<b>${esc(kto)}</b> ide posunovať.`, 'ok'); this.pytaj(); }
    else if (m.typ === 'pdnie') { clearInterval(this.tc); toast(`<b>${esc(kto)}</b> teraz nemôže.`, 'bad'); if (!this.d) this.zavri(); }
    else if (m.typ === 'pdkoniec') { const d = this.d || this.posl; if (m.ciel === 1) { this.karta = 1; this.stav(null); this.neuspech(m.text, d); } else { this.stav(null); this.zavri(); toast(`<b>${esc(kto)}</b> ukončil posun vo dvojici.`); } }
    else if (m.typ === 'pdhotovo') { let r = null; try { r = JSON.parse(m.text); } catch { /* bez karty */ } this.karta = 1; this.stav(null); if (r) this.odmena(r); this.h.api({ akcia: 'pdzoznam' }).then((q) => this.h.profil(q.profil)).catch(() => {}); }
    return true;
  }
  async prijmi(m) { try { this.star = 1; const r = await this.h.api({ akcia: 'pdano', pozvanka: m.id }); this.stav(r.pd); if (r.bezodmeny) this.h.toast('Odmenu z tejto stanice si dnes už dostal, tentoraz pomáhaš bez nej.'); await this.start(r.pd); } catch (e) { this.star = 0; this.h.toast(this.h.esc(e.message), 'bad'); } }
  // ------------------------------------------------------------ koniec
  odmena(r) { this.karta = 1; this.h.snd.beep(1320, 0.3); this.okno(`<h2>Misia splnená</h2><p>${r.eur ? 'Všetky vozne sú na svojom mieste.' : 'Všetky vozne sú na svojom mieste. Odmenu z tejto stanice si dnes už dostal.'}</p>${r.eur ? `<div class="odm"><b>+${suma(r.eur)}</b><b>+${r.xp} XP</b></div>${this.kurzHtml(r, r.p, 1)}` : ''}<div class="tl2"><button class="main" data-v="zavri">Hotovo</button></div>`); }
  neuspech(t, d) { const v = d && !d.posunovac; if (v) { this.st = d.st; this.komu = d.s; this.menoP = d.meno; } this.karta = 1; this.okno(`<h2>Misia sa skončila</h2><p>${this.h.esc(t || '')} Odmena teraz nie je, misiu však môžete hneď skúsiť znova.</p><div class="tl2">${v ? '<button class="main" data-v="pozvi">Pozvať znova</button>' : ''}<button data-v="zavri">Zavrieť</button></div>`); }
}
