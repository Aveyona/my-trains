// Hra online ako cestujúci v tretej osobe: hráč nemá vlastný vlak, začína pešo na nástupišti zvolenej stanice, pozrie si odchody, kúpi lístok,
// nastúpi do skutočného vlaku podľa grafikonu alebo k inému hráčovi, vystúpi kde chce a môže prestúpiť. S.cest = 1.
// Do vlaku sa dostane aj rovno z Mapy (src/nastup-mapa.js), vtedy si pred nástupom kúpi lístok na hodinu jazdy.
// Lístky si kupuje v telefóne, na smer (do stanice) alebo na čas (hodina v každom vlaku), bez lístka mu pri kontrole hrozí pokuta (includes/cestujuci.php).
// Chôdzu a cudzie vlaky robí src/peso.js, lístok a miestenku src/listok.js, ostatných hráčov src/spoluhraci.js a src/kamarat.js, výber v menu src/vyber.js.
import { hm } from './cestovny.js';
import { Potvrdenie } from './potvrdenie.js';

const HODINY = 3 * 36e5, BLIZKO = 900, PRI = 5; // koľko dopredu sú odchody, ako ďaleko siaha stanica (m), kedy je hráč pri dverách (m)
const S_LUDMI = (T) => T.typ !== 'Pn' && T.typ !== 'Sl';
/** odchody vlakov s cestujúcimi zo stanice st: [{ T, i, od, m = meškanie v minútach, ciel = konečná }] */
export const odchodyZo = (G, st, od, kolko = 14) => (G ? G.odchody(st, od, od + HODINY).filter((q) => S_LUDMI(q.T)).slice(0, kolko).map((q) => ({ ...q, m: G.meska(q.T, q.i), ciel: q.T.Z[q.T.Z.length - 1].st })) : []);
/** stanice, pri ktorých sa stojí v bode [x, z]: prvá je tá, v ktorej hráč je, za ňou ďalšie, kde sa dá z toho istého miesta nastúpiť (električky v Poprade, ozubnica v Štrbe, Korytnička v Ružomberku).
 *  Úzkorozchodná je prvá, len keď v okolí nie je stanica s normálnym rozchodom. To isté pravidlo má server (mytn_cestujuci_kde v includes/vezie.php), meniť naraz. */
export const stanicePri = (S, x, z) => { const N = [], U = []; S.forEach((s, i) => { const d = s.name ? Math.hypot(s.x - x, s.z - z) : 1e9; if (d < BLIZKO) (s.rz === 1435 ? N : U).push([d, i]); }); const p = (L) => L.sort((a, b) => a[0] - b[0]).map((q) => q[1]); return [...p(N).slice(0, 1), ...p(U).slice(0, N.length ? 9 : 1)]; };
/** kam vlak T ide zo svojej i-tej zastávky: [{ st, pr }] */
export const zastavkyPo = (G, T, i) => { const C = G.casy(T), V = new Set([C[i].st]); return C.slice(i + 1).filter((q) => q.pr < 8e15 && !V.has(q.st) && V.add(q.st)).map((q) => ({ st: q.st, pr: q.pr })); };
/** o koľko minút, slovom */
export const zaKolko = (ms) => { const m = Math.round(ms / 60000); return m < 1 ? 'o chvíľu' : m < 60 ? `o ${m} min` : `o ${Math.floor(m / 60)} h ${m % 60} min`; };
/** kde je bod [dx, dz] pre toho, kto sa pozerá smerom yaw */
export const smerom = (yaw, dx, dz) => { const f = -Math.sin(yaw) * dx - Math.cos(yaw) * dz, r = Math.cos(yaw) * dx - Math.sin(yaw) * dz; return Math.abs(f) >= Math.abs(r) ? (f > 0 ? 'pred tebou' : 'za tebou') : r > 0 ? 'vpravo' : 'vľavo'; };

export class CestujuciOnline {
  /** h = { S, net, look, app, peso(), online(), graf(), listok(), kamarat(), volby, ciel(vo), ohlas(názov), skut(T) → čas vlaku, api, toast, esc, touch, revizor(), klaves(akcia), odomkni(), mysou(), domov() = tlačidlo návratu k vlastnému vlaku alebo null } */
  constructor(h) {
    this.h = h; this.t = 0; this.T = 0; this.vo = null; this.st = -1; this.casDo = 0; this.casEur = 6; this.casUp = 0; this.caka = 0; const E = (this.el = document.createElement('div')); E.className = 'mt-odch'; E.hidden = true; E.setAttribute('role', 'dialog'); E.setAttribute('aria-label', 'Telefón: odchody a lístky'); h.app.append(E);
    E.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; b.blur(); if (b.dataset.z !== undefined) this.zavri(); else if (b.dataset.taxi !== undefined) { this.zavri(); this.h.taxi().vyber(); } else if (b.dataset.spat !== undefined) this.ukaz(this.O.co === 'listok' ? 'ciele' : 'odchody'); else if (b.dataset.v) this.vlak(+b.dataset.v); else if (b.dataset.c) this.kam(+b.dataset.c); else if (b.dataset.kup !== undefined) this.kup(); else if (b.dataset.cas !== undefined) this.kupCas(); else if (b.dataset.lod !== undefined) { this.zavri(); this.h.lod().klik(); } else if (b.dataset.bez !== undefined) this.vyber(this.O.id); });
    addEventListener('keydown', (e) => { if (E.hidden || e.code !== 'Escape') return; e.preventDefault(); e.stopImmediatePropagation(); this.zavri(); }, true);
  }
  get on() { return !!(this.h.S.cest && this.h.S.run); }
  meno(i) { return this.h.esc(this.h.net.stations[i] ? this.h.net.stations[i].name : ''); }

  // ---------------------------------------------------------------- začiatok a koniec
  /** hráč už stojí na nástupišti stanice st; id = vlak, ktorý si vybral v menu */
  zacni(st, id = 0) { this.zrus(); this.h.app.classList.add('mt-cest'); this.st = st; this.T = id; this.t = 1; this.casInfo(); const { h } = this; h.toast(`<b>${this.meno(st)}</b>. Si ${this.h.pol && this.h.pol().ma ? 'policajt a cestuješ zadarmo' : 'cestujúci'}. ` + (h.touch ? 'Kruhom vľavo dole chodíš, ťahaním po obraze sa rozhliadaš.' : 'W A S D = chôdza, Shift = beh, myšou sa rozhliadaš, C = pohľad.')); if (id) this.vlak(id); }
  zrus() { this.h.app.classList.remove('mt-cest'); this.T = 0; this.vo = null; this.O = null; this.H = ''; this.el.hidden = true; this.p0 = null; this.hl = ''; this.pok = ''; this.kT = 0; this.kD = 1e9; this.h.volby.ukaz('cestaon', null); }
  /** stanica, v ktorej hráč je, alebo −1 */
  tu() { const L = this.okolo(); return L.length ? L[0] : -1; }
  /** stanica, v ktorej je, a úzkorozchodné hneď vedľa */
  okolo() { const p = this.h.peso(); return stanicePri(this.h.net.stations, p.x, p.z); }

  // ---------------------------------------------------------------- tabuľa odchodov a pokladňa
  ukaz(co, o = {}) { const { S } = this.h; if (!S.cest) return; if (co === 'odchody') { const st = this.tu(); if (st < 0) return this.h.toast('Odchody uvidíš v stanici.'); this.st = st; } this.O = { ...this.O, co, ...o }; this.el.hidden = false; this.h.odomkni(); this.H = ''; this.kresli(); this.el.scrollTop = 0; this.t = 1; }
  zavri() { this.el.hidden = true; this.O = null; this.t = 1; this.h.mysou(); }
  /** odchod vlaku id zo stanice, v ktorej hráč je, alebo z úzkorozchodnej vedľa: { T, i, od, st } alebo null */
  odchod(id) { const G = this.h.graf(), T = G && G.vlak(id); if (!T) return null; const C = G.casy(T); for (const st of new Set([this.st, ...this.okolo()])) { const i = C.findIndex((q, k) => q.st === st && k < C.length - 1 && q.od < 8e15); if (i >= 0) return { T, i, od: C[i].od, st }; } return null; }
  /** spoj, na ktorý sa kupuje lístok: { T, od, z = nástup, Z = ďalšie zastávky }; vo vlaku je to ten, v ktorom hráč ide */
  spoj() { if (this.h.peso().vo) return this.trat(); const q = this.O && this.odchod(this.O.id); return q && { T: q.T, od: q.od, z: q.st, Z: zastavkyPo(this.h.graf(), q.T, q.i) }; }
  /** vlak podľa poriadku, v ktorom hráč ide; null = do tohto vlaku lístok netreba */
  trat() { const w = this.h.peso().vo; if (!w || w.typ === 'odst') return null; const t = this.h.listok().h.trat(); return t && t.Z.length ? { T: t.T, od: 0, z: t.z, Z: t.Z } : null; }
  /** lístok, ktorý má hráč v telefóne a ešte ho nepoužil */
  listok() { const P = this.h.listok().P; return P && P.faza === 'cesta' ? P : null; }
  vlak(id) { const q = this.odchod(id), P = this.listok(); if (!q) return this.ukaz('odchody'); if (P && zastavkyPo(this.h.graf(), q.T, q.i).some((z) => z.st === P.st)) return this.vyber(id); this.ukaz('ciele', { id }); }
  vyber(id) { this.T = id; this.zavri(); const q = this.odchod(id); if (q) this.h.toast(`Pôjdeš vlakom <b>${this.h.esc(q.T.cislo)}</b>, odchod o ${hm(q.od)}.`, 'ok'); }
  async kam(st) {
    const O = this.O, q = this.spoj(); if (!q || O.caka) return; O.caka = 1; try { const r = await this.h.api({ akcia: 'cesinfo', z: q.z, st: [st] }); if (this.O !== O) return; O.caka = 0; this.ukaz('listok', { st, cena: r.ceny[0], bol: (r.bol || []).includes(st) }); } catch (e) { O.caka = 0; this.h.toast(this.h.esc(e.message || 'Predaj lístkov teraz nefunguje, skús to o chvíľu.'), 'bad'); }
  }
  async kup() {
    const O = this.O, q = this.spoj(); if (!q || O.caka) return; const vo = this.h.peso().vo, Z = q.Z, c = Z.find((z) => z.st === O.st); if (!c) return; O.caka = 1; this.kresli();
    try { const r = await this.h.api({ akcia: 'cesstart', z: q.z, dal: Z[0].st, st: O.st }); if (!this.h.S.cest) return; this.h.listok().P = { faza: 'cesta', Z, z: q.z, st: O.st, pr: c.pr, eur: r.eur, m: null }; if (vo) { this.zavri(); if (this.h.peso().vo === vo) this.h.listok().miesto(); } else this.vyber(O.id); this.h.toast(`Máš v telefóne lístok do stanice <b>${this.meno(O.st)}</b> za ${r.eur} €.${vo ? '' : ` Vlak ${this.h.esc(q.T.cislo)} odchádza o ${hm(q.od)}.`}`, 'ok'); } catch (e) { O.caka = 0; this.kresli(); this.h.toast(this.h.esc(e.message || 'Lístok sa nepodarilo kúpiť.'), 'bad'); }
  }
  // ---------------------------------------------------------------- lístok na čas
  /** koľko ms ešte platí lístok na čas */
  /** policajt cestuje zadarmo, ako keby mal stále platný lístok */
  get polic() { return !!(this.h.pol && this.h.pol().ma); }
  cas() { return this.polic ? 864e5 : Math.max(0, this.casDo - Date.now()); }
  zostava() { const m = Math.ceil(this.cas() / 60000); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : m + ' min'; }
  prijmiCas(r) { this.casDo = Date.now() + (r.zost || 0); this.casEur = r.eur ?? this.casEur; const c = this.cas(); this.casUp = !c ? 3 : c < 180000 ? 2 : c < 600000 ? 1 : 0; this.t = 1; }
  /** cenu a platnosť pozná server */
  async casInfo() { try { this.prijmiCas(await this.h.api({ akcia: 'cescas' })); return true; } catch { return false; } }
  /** opýta sa a kúpi hodinu jazdy; platný lístok predĺži. Vráti true, keď je lístok kúpený */
  async kupCas(t = '') {
    const { h } = this; if (this.kupuje) return false; this.kupuje = 1;
    try { if (!this.pt) { const O = document.createElement('div'); O.className = 'mt-md mt-ptl'; h.app.append(O); this.pt = new Potvrdenie(O, h.esc, () => { const c = h.online() && h.online().cfg; return (c && c.profil && c.profil.peniaze) || 0; }); }
      h.odomkni(); const pred = this.cas() > 0; if (!await this.pt.pytaj({ co: 'kúpiť', n: 'Lístok na 1 hodinu jazdy', eur: -this.casEur, t: `Platí v každom vlaku a na smere nezáleží. ${pred ? `Hodina sa pripočíta k lístku, ktorý máš, ten platí ešte ${this.zostava()}.` : 'Hodina začne plynúť hneď po kúpe.'}${t ? ' ' + t : ''}` })) return false;
      this.prijmiCas(await h.api({ akcia: 'cescas', kup: 1 })); h.toast(`Máš v telefóne lístok na čas, platí ešte ${this.zostava()}.`, 'ok'); if (this.O && !this.el.hidden) { if (h.peso().vo) this.zavri(); else if (this.O.id && this.O.co !== 'odchody') this.vyber(this.O.id); else this.kresli(); } return true;
    } catch (e) { h.toast(h.esc(e.message || 'Lístok sa nepodarilo kúpiť.'), 'bad'); return false; } finally { this.kupuje = 0; }
  }
  /** pred nástupom z Mapy do vlaku T podľa poriadku: hráč musí mať lístok, bez neho sa nenastupuje */
  async predNastupom(T) { const P = this.listok(); if (P && this.h.graf().casySkut(T).some((q) => q.st === P.st && q.pr < 8e15 && q.pr > Date.now())) return true; if (!await this.casInfo()) { this.h.toast('Predaj lístkov teraz nefunguje, skús to o chvíľu.', 'bad'); return false; } return this.cas() > 60000 || this.kupCas(`Potom nastúpiš do vlaku ${T.cislo}.`); }
  /** včas upozorní, že sa lístok na čas končí; kto má lístok do stanice alebo ide vlakom bez lístka, toho sa to netýka */
  strazCas(w) {
    const c = this.cas(), n = !c ? 3 : c < 180000 ? 2 : c < 600000 ? 1 : 0; if (n <= this.casUp) return; this.casUp = n; if (!w || !this.trat() || this.naSmer(w)) return;
    this.h.toast(n === 3 ? `<b>Lístok na čas sa skončil.</b> Kúp si v telefóne nový. ${this.varuj()}` : `Lístok na čas platí už len ${this.zostava()}. Predĺžiš si ho v telefóne.`, 'bad', 7000);
  }
  casHtml() { if (this.polic) return ''; const c = this.cas(); return `<h4>Na čas</h4><button type="button" class="od cas" data-cas><b>1 h</b><span><b>${c ? 'Predĺžiť o hodinu' : 'Hodina jazdy'}</b><small>${c ? `Tvoj lístok platí ešte ${this.zostava()}.` : 'Platí v každom vlaku, na smere nezáleží.'}</small></span><em>${this.casEur} €</em></button>`; }

  /** hráči, ktorí vedú vlak v tejto stanici alebo k nej idú */
  hraci() { const on = this.h.online(), L = [this.st, ...this.okolo()]; return on ? on.hraci.filter((q) => q.id !== on.cfg.id && on.vek(q) < 25 && (L.includes(q.d.stoji) || L.includes(q.d.st)) && !q.d.gvd).slice(0, 4) : []; }
  kresli() {
    const O = this.O, { h } = this, G = h.graf(), e = h.esc, now = Date.now(); if (!O || this.el.hidden) return; let H = '', n = '';
    const vo = !!h.peso().vo; if (O.co !== 'odchody' && !this.spoj()) { if (vo) return this.zavri(); O.co = 'odchody'; }
    if (O.co === 'odchody') {
      const P = this.listok(), Z = h.online() ? h.online().zabrate() : new Set(), L = [...new Set([this.st, ...this.okolo()])].flatMap((st) => odchodyZo(G, st, now - 20000).map((q) => ({ ...q, z: st }))).sort((a, b) => a.od - b.od).filter((q, i, A) => A.findIndex((x) => x.T.id === q.T.id) === i).slice(0, 18), R = this.hraci(); n = `Odchody, ${this.meno(this.st)}`; H = `<p><b>Teraz:</b> ${P ? `Lístok do stanice ${this.meno(P.st)} platí. Vyber vlak, ktorý tam ide.` : L.length && this.cas() ? (this.polic ? 'Cestuješ zadarmo. ' : 'Lístok na čas máš. ') + 'Vyber vlak, ktorým pôjdeš.' : L.length ? 'Vyber vlak, ktorým pôjdeš.' : 'V najbližších troch hodinách odtiaľto nič nejde. Skončíš v menu a začneš v inej stanici.'}</p>${this.h.taxi && this.h.taxi().tlacidlo() ? '<button type="button" class="od" data-taxi><b>Taxík</b><span><b>Zavolať taxík</b><small>Odvezie ťa do stanice, ktorú si vyberieš.</small></span></button>' : ''}${this.h.lod ? this.h.lod().html() : ''}${this.casHtml()}<h4>Odchody</h4>`
        + L.map((q) => { const ide = P && zastavkyPo(G, q.T, q.i).some((z) => z.st === P.st); return `<button type="button" class="od${ide ? ' ide' : ''}" data-v="${q.T.id}"><b>${hm(q.od)}</b><span><b>${this.meno(q.ciel)}</b><small>${e(q.T.cislo)}${q.T.nazov ? ' ' + e(q.T.nazov) : ''}${q.z !== this.st ? ', zo stanice ' + this.meno(q.z) : ''}${Z.has(q.T.id) ? ', vedie hráč' : ''}${ide ? ', ide do stanice ' + this.meno(P.st) : ''}</small></span><em${q.m ? ' class="mes"' : ''}>${q.m ? '+' + q.m + ' min' : zaKolko(q.od - now)}</em></button>`; }).join('')
        + (R.length ? `<h4>Vlaky hráčov</h4>${R.map((q) => `<div class="hr"><b>${e(q.meno)}</b><small>${e(q.d.vlak || 'vlastný vlak')}, ${this.okolo().includes(q.d.stoji) ? 'stojí tu, môžeš nastúpiť' : 'blíži sa k stanici'}</small></div>`).join('')}` : '');
    } else {
      const q = this.spoj(), Z = q.Z, ted = q.od || now, odc = q.od ? `odchod ${hm(q.od)}` : 'si vo vlaku'; n = `${e(q.T.cislo)}, ${odc}`;
      if (O.co === 'ciele') H = `<p><b>Teraz:</b> ${this.cas() ? (this.polic ? 'Cestuješ zadarmo. ' : 'Lístok na čas máš. ') + 'Do stanice si ho kúp, keď chceš pečiatku.' : 'Vyber si lístok na čas alebo na smer. ' + this.varuj()}</p>${this.casHtml()}<h4>Na smer, do stanice</h4>${Z.map((z) => `<button type="button" class="od" data-c="${z.st}"><b>${hm(z.pr)}</b><span><b>${this.meno(z.st)}</b></span><em>${zaKolko(z.pr - ted).replace(/^o (chvíľu)?/, (_, c) => (c ? '1 min' : ''))}</em></button>`).join('')}${vo ? '' : `<div class="tl"><button type="button" data-spat>Iný vlak</button><button type="button" data-bez>${this.cas() ? 'Ísť s lístkom na čas' : 'Bez lístka'}</button></div>`}`;
      else H = `<p><b>Teraz:</b> Kúp si lístok.</p><div class="li"><small>${this.meno(q.z)}</small><b>${this.meno(O.st)}</b><span>${e(q.T.cislo)}, ${odc}, príchod ${hm((Z.find((z) => z.st === O.st) || { pr: 0 }).pr)}</span><span>${O.bol ? 'Pečiatku z tejto stanice už máš.' : 'Za prvú návštevu dostaneš pečiatku.'}</span></div><div class="tl"><button type="button" class="main" data-kup${O.caka ? ' disabled' : ''}>${O.caka ? 'Kupujem…' : `Kúpiť lístok za ${O.cena} €`}</button><button type="button" data-spat>Iná stanica</button></div>`;
    }
    H = `<div class="st"><span>${hm(now)}</span><span>Lístky</span></div><div class="hl"><h3>${n}</h3><button type="button" data-z>Zavrieť</button></div><div class="te">${H}</div>`; if (H === this.H) return; this.H = H; const te = this.el.querySelector('.te'), y = te ? te.scrollTop : 0; this.el.innerHTML = H; if (this.co === O.co) this.el.querySelector('.te').scrollTop = y; this.co = O.co;
  }

  // ---------------------------------------------------------------- kontrola lístka
  eur() { const n = this.h.online() && this.h.online().cfg.pokuta; return n ?? 60; }
  varuj() { const n = this.eur(); return n ? `Bez lístka ti pri kontrole hrozí pokuta ${n} €.` : 'Bez lístka sa cestovať nesmie.'; }
  /** má hráč lístok, ktorý v tomto vlaku platí? */
  plati(w) { return this.cas() > 0 || this.naSmer(w); }
  /** platí v tomto vlaku jeho lístok do stanice? */
  naSmer(w) { const P = this.listok(); if (!P || P.zly) return false; const c = this.h.ciel(w); return !(P.pri && c && c.st !== P.st); }
  /** sprievodca hry prišiel k hráčovi (src/revizor.js, v jednotkách len ohlásením) */
  async kontrola() {
    const w = this.h.peso().vo, { toast } = this.h; if (!this.on || !w || this.h.hracSpr()) return; this.kT = 0; this.kD = 1e9; const dobre = (t) => setTimeout(() => toast('<b>Sprievodca:</b> ' + t), 1600);
    if (!this.trat()) return dobre('V tomto vlaku lístok netreba. Príjemnú cestu.'); if (this.plati(w)) return dobre('Ďakujem, lístok platí. Príjemnú cestu.'); if (this.pok === w.typ + w.id) return dobre('Doklad o pokute máte, v poriadku. Príjemnú cestu.');
    try { const r = await this.h.api({ akcia: 'cespokuta', k: (w.typ === 'hrac' ? 'h' : 'g') + w.id, mimo: this.listok() ? 1 : 0 }); if (r.listok) return dobre('Ďakujem, lístok platí. Príjemnú cestu.'); if (r.uz) { this.pok = w.typ + w.id; return dobre('Doklad o pokute máte, v poriadku.'); } this.pokuta(r, 'Sprievodca'); } catch { dobre('Terminál mi nefunguje. Lístok si, prosím, kúpte v telefóne.'); }
  }
  /** r = { eur, xp } už strhol server; pokutu mohol dať aj iný hráč, ktorý pracuje ako sprievodca */
  pokuta(r, kto) { const w = this.h.peso().vo; if (w) this.pok = w.typ + w.id; this.t = 1; this.h.toast(`<b>${kto}:</b> Cestujete bez lístka. ${r.eur ? `Pokuta je ${r.eur} €.` : 'Peniaze nemáte, dnes to nechám tak.'}${r.xp ? ` Ako rušňovodič máte ísť príkladom, strácate ${r.xp} XP.` : ''} ${r.hrac ? 'Kúpte si lístok v telefóne, inak vás môžem vyhodiť z vlaku.' : 'Týmto vlakom môžete ísť ďalej.'}`, 'bad', 9000); }
  /** hráč, ktorý pracuje ako sprievodca, ho vyhodil: vystúpi, len čo vlak stojí v stanici, nikdy počas jazdy; r = { eur, xp, k = vlak, uz = pokutu už mal } */
  vyhodeny(r, kto) { const w = this.h.peso().vo; if (!this.on || !w || (w.typ === 'hrac' ? 'h' : 'g') + w.id !== r.k) return; this.pok = w.typ + w.id; this.vyh = { w, kto }; this.zavri(); this.h.toast(`<b>${kto}:</b> Nemáte lístok, z vlaku musíte vystúpiť. ${r.uz ? 'Pokutu ste už zaplatili.' : r.eur ? `Pokuta je ${r.eur} €.` : ''}${r.xp ? ` Ako rušňovodič strácate ${r.xp} XP.` : ''}`, 'bad', 9000); this.t = 1; }
  /** vráti true, keď práve vystúpil */
  vyhodKrok(p) { const V = this.vyh; if (!V) return false; if (p.vo !== V.w) { this.vyh = null; return false; } const c = this.h.ciel(V.w); if (Math.abs(p.rych()) > 0.05 || !(c && c.vStanici)) return false; this.vyh = null; p.vystup(); if (p.vo) return false; this.h.toast(`${V.kto} ťa vyhodil z vlaku ${this.h.esc(V.w.cislo)}, lebo si nemal lístok. Kúp si ho v telefóne a môžeš cestovať ďalej.`, 'bad', 10000); return true; }
  /** v jednotkách a poschodových vozňoch sprievodca uličkou nechodí, kontrola sa ohlási a o chvíľu príde */
  obchadza(w, v) { const R = this.h.revizor(); if (Math.abs(v) < 3 || this.h.hracSpr() || (R && R.W) || !this.trat()) return; const p = this.kT; this.kT += 0.4; if (this.kT < this.kD) return; if (p < this.kD) return void this.h.toast('<b>Sprievodca:</b> Dobrý deň, pripravte si lístky na kontrolu.' + (this.plati(w) ? '' : ' Lístok si ešte stihneš kúpiť v telefóne.')); if (this.kT > this.kD + 30) this.kontrola(); }

  // ---------------------------------------------------------------- vlak pri nástupišti
  /** najbližšie dvere vlaku id: { q = vozidlo, z, x, y = miesto dverí vo svete, d } alebo null */
  dvere(id) {
    const p = this.h.peso(); let n = null; for (const q of p.vozidla(700)) {
      if (!p.osobny(q) || !(q.typ === 'ai' ? q.id === id : q.typ === 'hrac' && q.q.d.gvd === id) || Math.abs(q.v) > 0.05) continue; const o = q.car ? null : q.spec.osob, D = q.car ? q.V.dvereZ(q.car) : o.dvere.concat(o.dvere.map((z) => -z)), l = p.miestne(q), lx = l.x, lz = l.z, z = D.reduce((a, b) => (Math.abs(b - lz) < Math.abs(a - lz) ? b : a)), d = Math.hypot(Math.max(0, Math.abs(lx) - 1.45), lz - z); if (!n || d < n.d) n = { q, z, d };
    } if (n) { const w = n.q.G.localToWorld(n.q.G.position.clone().set(0, 0, n.z)); n.x = w.x; n.y = w.z; } return n;
  }
  kVlaku() { const D = this.dvere(this.T), p = this.h.peso(); if (!D || p.vo) return this.h.toast('Vlak už v stanici nestojí.'); p.poloz(D.q.G, [D.z], D.z); p.L = p.vozidla(); this.h.look.yaw += Math.PI; p.pa = this.h.look.yaw; this.t = 1; }
  /** vystúpiť z vlaku, ktorý stojí */
  vystup() { const p = this.h.peso(); if (p.vo) p.vystup(); this.t = 1; }
  /** tlačidlo pri sedadle (src/miesto-vozen.js) */
  tlacidlo() { const p = this.h.peso(); if (!this.on || !p.vo || p.vo.typ === 'odst' || Math.abs(p.rych()) > 0.05) return null; const c = this.h.ciel(p.vo); return c && c.vStanici ? { stoji: 1, f: () => this.vystup() } : null; }

  // ---------------------------------------------------------------- priebeh
  krok(dt) {
    const { S } = this.h, p = this.h.peso(); if (!S.cest) { if (this.st >= 0) { this.zrus(); this.st = -1; this.h.listok().zrus(); } return; } if (!S.run || this.caka || (this.t += dt) < 0.4) return; this.t = 0; if (p.on) this.vyhodKrok(p); this.strazCas(p.on ? p.vo : null); if (p.on && p.vo) this.obchadza(p.vo, p.rych());
    if (!p.on) { const q = this.p0; if (q) p.obnov(q.x, q.z, q.y, q.a); p.drzY = 0; return; } // bez vlastného vlaku sa nemá kam vrátiť
    if (!p.vo) this.p0 = { x: p.x, y: p.y, z: p.z, a: this.h.look.yaw }; if (p.vo !== this.vo) { const bol = this.vo; this.vo = p.vo; if (bol) this.vystupil(); if (p.vo) this.nastupil(); }
    if (!this.h.online()) return this.h.volby.ukaz('cestaon', null); // neprihlásený: lístky, odchody ani taxík nemá, chodí len pri letisku
    if (!this.el.hidden || (this.h.taxi && this.h.taxi().otvorene)) { this.kresli(); return this.h.volby.ukaz('cestaon', null); } const o = p.auto ? null : p.vo ? this.vnutri(p.vo) : this.vonku(); if (o && !p.vo) { const k = this.h.kamarat() && this.h.kamarat().tlacidlo(); if (k) o.volby.push(k); const x = this.h.taxi && this.h.taxi().tlacidlo(); if (x) o.volby.push(x); const l = this.h.letJ && this.h.letJ().tlacidlo(); if (l) o.volby.push(l); const r = this.h.letisko && this.h.letisko().tlacidlo(); if (r) o.volby.push(r); const ch = this.h.letisko && this.h.letisko().choc.tlacidlo(); if (ch) o.volby.push(ch); const m = this.h.lod && this.h.lod().tlacidlo(); if (m) o.volby.push(m); } if (o) { const kf = this.h.kufor && this.h.kufor(); if (kf) { const q = kf.tlacidlo(); if (q) o.volby.push(q); o.text = kf.riadok() + o.text; } const x = this.h.pol && this.h.pol().tlacidlo(); if (x) o.volby.push(x); const d = this.h.domov && this.h.domov(); if (d) o.volby.push(d); } this.h.volby.ukaz('cestaon', o);
  }
  nastupil() { this.el.hidden = true; this.O = null; this.hl = ''; const P = this.listok(); this.T = 0; { const w = this.h.peso().vo; if (!w.ws && !w.mam) { const s = w.z > 0 ? 1 : -1, can = (x, z) => (w.car ? w.V.can(x, z) : w.cab.can(x, z)), d = [1.8, 1.4, 1, 0.7].find((k) => can(0, w.z) && can(0, w.z - s * k) && can(0, w.z - s * k / 2)); this.h.look.yaw = s > 0 ? 0 : Math.PI; if (d) { w.x = 0; w.z -= s * d; } } } /* pozerá sa pozdĺž vozňa, za chrbtom je miesto na kameru */ this.bez = 0; this.kT = 0; this.kD = 100 + Math.random() * 150; const t = this.trat(); if (!P || !t) return; const z = t.Z.find((c) => c.st === P.st); if (z) { P.zly = 0; P.pr = z.pr; this.h.listok().miesto(); } else P.zly = 1; }
  vystupil() { this.st = this.tu(); const P = this.listok(), st = P && this.okolo().includes(P.st) ? P.st : this.st; /* lístok do električiek platí, aj keď je hneď vedľa veľká stanica */ this.T = 0; this.h.listok().vystupil(st); }
  /** panel pre toho, kto stojí na stanici */
  vonku() {
    const { h } = this, st = this.tu(), e = h.esc, G = h.graf(), P = this.listok(), cas = this.cas() > 0, odch = (main) => ({ t: 'Telefón: odchody a lístky', main, f: () => this.ukaz('odchody') }); if (st < 0) return { nadpis: 'Si mimo stanice', text: '<b>Teraz:</b> Vráť sa na nástupište.', volby: [{ t: 'Späť na nástupište', main: 1, f: () => { h.peso().naPeron(); this.t = 1; } }] }; this.st = st;
    const N = { nadpis: this.meno(st), pod: P ? 'lístok: ' + this.meno(P.st) : cas ? this.polic ? (this.h.pol().sluzba ? 'policajt v službe' : 'cestuješ zadarmo') : `lístok platí ${this.zostava()}` : hm(Date.now()) }; if (!G) return { ...N, text: 'Načítavam cestovný poriadok…', volby: [] }; if (!this.T) return { ...N, text: `<b>Teraz:</b> ${P ? `Lístok do stanice ${this.meno(P.st)} ešte platí. Otvor telefón a vyber si ďalší vlak.` : cas ? (this.polic ? 'Cestuješ zadarmo. ' : 'Lístok na čas máš. ') + 'Otvor telefón a vyber si vlak.' : `Otvor telefón, vyber si vlak a kúp si lístok. ${this.varuj()}`}`, volby: [odch(1)] };
    const q = this.odchod(this.T), now = Date.now(); if (!q) { this.T = 0; return this.vonku(); } const T = q.T, V = `Vlak ${e(T.cislo)}`, p = G.poloha(T, h.skut(T)), D = p && p.stoji && p.i === q.i ? this.dvere(T.id) : null, este = q.od - now;
    if (!D && ((p && (p.i > q.i)) || este < -90000 || p === null && este < -20000)) { this.T = 0; h.toast(`${V} už odišiel. Vyber si ďalší.`, 'bad'); return this.vonku(); }
    if (!D) { const m = G.meska(T, q.i), pr = (q.i ? G.casySkut(T)[q.i].pr : q.od - 240000 /* vo východiskovej stanici stojí štyri minúty vopred */) - now; return { ...N, text: `<b>Teraz:</b> ${pr < 60000 ? `${V} prichádza. Ustúp od kraja nástupišťa.` : `Počkaj na nástupišti. ${V} do stanice ${this.meno(T.Z[T.Z.length - 1].st)} odchádza o ${hm(q.od)}, ${zaKolko(este)}${m ? `, mešká ${m} min` : ''}.`}`, volby: [...(P || cas ? [] : [{ t: 'Kúpiť lístok', main: 1, f: () => this.ukaz('ciele', { id: T.id }) }]), { ...odch(), t: 'Iný vlak' }] }; }
    const pe = h.peso(), o = pe.priDverach(), tu = o && ((o.p.q.typ === 'ai' && o.p.q.id === T.id) || (o.p.q.typ === 'hrac' && o.p.q.q.d.gvd === T.id)), kedy = este > 60000 ? ` Odchádza ${zaKolko(este)}.` : este > 0 ? ' O chvíľu odchádza.' : '';
    const bez = P || cas ? '' : ` Nemáš lístok${this.eur() ? `, hrozí ti pokuta ${this.eur()} €` : ''}.`, tel = P || cas ? [] : [{ t: 'Kúpiť lístok', f: () => this.ukaz('ciele', { id: T.id }) }]; if (tu && pe.h.dvere.otvorene(o.w, o.i)) return { ...N, text: `<b>Teraz:</b> Dvere sú otvorené, vojdi dnu.${kedy}${bez}`, volby: [{ t: 'Nastúpiť', main: 1, f: () => { pe.nastup(); this.t = 1; } }, ...tel] };
    if (tu) return { ...N, text: `<b>Teraz:</b> Otvor dvere vlaku ${e(T.cislo)}${h.touch ? '' : ` klávesom ${e(h.klaves('ukon'))}`}.${kedy}`, volby: [{ t: 'Otvoriť dvere', main: 1, f: () => { pe.sadni(); this.t = 1; } }] };
    return { ...N, text: `<b>Teraz:</b> ${V} stojí. ${D.d > PRI ? `Najbližšie dvere sú ${Math.round(D.d)} m ${smerom(h.look.yaw, D.x - pe.x, D.y - pe.z)}.` : 'Príď k jeho dverám.'}${kedy}`, volby: [{ t: 'Ísť k dverám', main: 1, f: () => this.kVlaku() }, ...tel, { ...odch(), t: 'Iný vlak' }] };
  }
  /** panel vo vlaku; kým má hráč lístok alebo si vyberá cieľ, vedie ho src/listok.js */
  vnutri(w) {
    const { h } = this, e = h.esc, p = h.peso(), stoji = Math.abs(p.rych()) < 0.05, von = { t: 'Vystúpiť', main: 1, f: () => this.vystup() }; if (w.typ === 'odst') return { nadpis: 'Odstavený vozeň', text: '<b>Teraz:</b> Tento vozeň nikam nejde. Vystúp a vyber si vlak z odchodov.', volby: [von] };
    const c = h.ciel(w), tu = c && c.vStanici && stoji; if (c && !c.vStanici && c.s < 100 && this.hl !== c.id) { this.hl = c.id; h.ohlas(c.nazov); } if (this.vyh && this.vyh.w === w) return { nadpis: 'Musíš vystúpiť', pod: 'bez lístka', text: `<b>Teraz:</b> Sprievodca ťa z vlaku vyhodil. ${c ? `Vystúpiš v stanici ${e(c.nazov)}` : 'Vystúpiš v najbližšej stanici'}, len čo vlak zastaví.`, volby: [] }; const cas = this.cas() > 0; if (h.listok().P && (!cas || this.naSmer(w))) return null; const treba = !!this.trat(), dal = this.pok === w.typ + w.id, N = { nadpis: `Vlak ${e(w.cislo)}`, pod: !treba ? 'lístok netreba' : cas ? `lístok platí ${this.zostava()}` : dal ? 'pokuta zaplatená' : 'bez lístka' }, kup = treba ? [{ t: cas ? 'Telefón: lístky' : 'Telefón: kúpiť lístok', f: () => this.ukaz('ciele') }] : [];
    if (treba && !cas && !dal && !tu && !(this.bez > Date.now())) return { ...N, text: `<b>Teraz:</b> Kúp si lístok v telefóne, kým príde sprievodca. ${this.varuj()}`, volby: [{ ...kup[0], main: 1 }, { t: 'Teraz nie', f: () => { this.bez = Date.now() + 90000; this.t = 1; } }] }; if (w.ws && !tu) return null;
    if (tu) return { ...N, text: `Stanica <b>${e(c.nazov)}</b>.`, volby: [{ ...von, main: 0 }, ...kup] }; return { ...N, text: `<b>Teraz:</b> Sadni si na voľné miesto${h.touch ? ' tlačidlom Sadnúť' : ` klávesom ${e(h.klaves('ukon'))}`}.${c ? ` Nasleduje ${e(c.nazov)}.` : ''}`, volby: kup };
  }
}
