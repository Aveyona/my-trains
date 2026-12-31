// Prenosné rádio na pulte: skutočné stanice z prehrávača na webe (doplnok My Player). Kým hrá, rušeň je stíšený, v osobnom vlaku sa dá pustiť aj do vozňov.
// Medzi hráčmi ide len číslo stanice (online.poza → rad, includes/online.php), každý si ju prehráva sám a vo vozni si ju môže vypnúť.
import { RadioPredmet } from './kabradio-model.js';

const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const IK = { x: 'M6 6l12 12M18 6L6 18', zap: 'M12 3v9M7 6a8 8 0 1 0 10 0', sp: 'M15 5l-7 7 7 7', da: 'M9 5l7 7-7 7', hv: 'M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3.1 1.2-6.2L3 9.6l6.3-.8z' }, ik = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[n]}"/></svg>`;
const bez = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const krajina = (() => { let D; return (k) => { try { D = D || new Intl.DisplayNames(['sk'], { type: 'region' }); return D.of(k) || k; } catch (e) { return k; } }; })();
/** stanica, ktorú sa dá prehrať na zabezpečenej stránke */
const dobra = (s) => !!s && s.type === 'radio' && !s.bad && !s.resolve && /^https:\/\//.test(s.stream || '');
const POKUSY = 3;

export class KabRadio {
  /** h = { app, S, cfg = { url, hls, nonce } alebo null, store, snd, esc, toast, touch, kde() → { typ: 'kabina' | 'vozen' | 'okno' | 'vonku' | 'auto', k = sila } alebo null, host() → { id, meno, st } alebo null (vlak iného hráča), osobny() = vlak má miesta pre cestujúcich, vysiela() = hráč práve hovorí vysielačkou, zmena() = povedz ostatným, uloz() = ulož hlasitosti, mysou, odomkni } */
  constructor(h) {
    this.h = h; const { store } = h; this.st = store.get('kabradio', null); if (this.st && !dobra(this.st)) this.st = null; this.zap = false; this.auto = false; this.ine = false; /* v aute je druhé rádio, zapína sa samostatne: ine = rádio, pri ktorom hráč nesedí */ this.vozne = !!store.get('kabradioVozne', 0); this.poc = !!store.get('kabradioPoc', 1); this.cc = store.get('kabradioCc', 'SK'); this.kr = {}; this.podla = new Map(); this.obl = new Set(); this.oblS = []; this.filt = 'vsetky'; this.hlad = ''; this.a = null; this.hra = null; this.stav = ''; this.t = 1; this.model = new RadioPredmet();
    const E = (this.el = el('section', 'mt-kr')); E.hidden = true; E.setAttribute('role', 'dialog'); E.setAttribute('aria-label', 'Rádio');
    E.innerHTML = `<header><h2>Rádio</h2><button type="button" data-r="zavri" aria-label="Zavrieť rádio">${ik('x')}</button></header><div class="hr"><div class="ds"><b></b><span role="status"></span></div><div class="ov"><button type="button" data-r="pred" aria-label="Predošlá stanica">${ik('sp')}</button><button type="button" class="zap" data-r="zap">${ik('zap')}<span></span></button><button type="button" data-r="dalsia" aria-label="Ďalšia stanica">${ik('da')}</button></div><label class="hl">Hlasitosť<input type="range" min="0" max="1" step="0.05"></label><button type="button" class="vz" data-r="vozne" aria-pressed="false"></button></div><div class="vy"><div class="fi"><button type="button" data-f="vsetky">Všetky</button><button type="button" data-f="oblubene">Obľúbené</button><select aria-label="Krajina"></select></div><input type="search" placeholder="Hľadať stanicu alebo žáner" aria-label="Hľadať stanicu alebo žáner" autocomplete="off" enterkeyhint="search"><ul></ul></div>`;
    h.app.append(E); const q = (s) => E.querySelector(s); Object.assign(this, { nazov: q('.ds b'), popis: q('.ds span'), tlZap: q('.zap'), tlVoz: q('.vz'), hlas: q('.hl input'), vyb: q('.vy'), ul: q('ul'), sel: q('select'), inp: q('[type=search]'), ov: q('.ov') });
    E.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.r) this.akcia(d.r); else if (d.f) { this.filt = d.f; this.kresliZoznam(); } else if (d.s) this.vyber(+d.s); else if (d.o) this.oblub(+d.o); if (b.isConnected) b.blur(); }); // klávesy ostanú vlaku
    this.inp.addEventListener('input', () => { this.hlad = this.inp.value; this.kresliZoznam(); }); this.inp.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); this.inp.blur(); } });
    this.sel.addEventListener('change', () => { this.cc = this.sel.value; store.set('kabradioCc', this.cc); this.sel.blur(); this.nacitaj(); }); this.sel.addEventListener('keydown', (e) => e.stopPropagation());
    this.hlas.addEventListener('input', () => { h.snd.setSk('hudbar', +this.hlas.value); this.t = 1; }); this.hlas.addEventListener('change', () => { h.uloz(); this.hlas.blur(); });
    for (const n of ['pointerdown', 'wheel', 'touchstart']) E.addEventListener(n, (e) => e.stopPropagation(), { passive: true });
  }
  get otvorene() { return !this.el.hidden; }
  /** čo sa posiela ostatným hráčom: [stanica, 1 = aj vo vozňoch]; 0 = nehrá */
  von() { if (this.auto) return this.h.S.run ? this.vonV : 0; return this.zap && this.st && this.h.S.run && !this.h.S.sleduj ? [this.st.id, this.vozne && this.h.osobny() ? 1 : 0] : 0; }

  // ---------------------------------------------------------------- zoznam staníc
  async api(cesta, telo) {
    const { cfg } = this.h; if (!cfg || !cfg.url) throw new Error('bez zoznamu'); const n = cfg.nonce && cfg.nonce(), r = await fetch(cfg.url + cesta, { credentials: 'same-origin', ...(telo ? { method: 'POST', body: JSON.stringify(telo) } : {}), headers: { ...(telo ? { 'Content-Type': 'application/json' } : {}), ...(n && /^favs/.test(cesta) ? { 'X-WP-Nonce': n } : {}) } }); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json();
  }
  async nacitaj() {
    const cc = this.cc; this.chyba = ''; if (!this.kr[cc]) {
      this.kresliZoznam(); try { const j = await this.api('stations?cc=' + encodeURIComponent(cc)); this.kr[cc] = (j.stations || []).filter(dobra); for (const s of this.kr[cc]) this.podla.set(s.id, s); } catch (e) { this.chyba = 'Zoznam staníc sa nenačítal. Skontroluj pripojenie a otvor rádio znova.'; }
    }
    if (!this.oblN) { this.oblN = 1; const { cfg, store } = this.h; try { const L = cfg && cfg.nonce && cfg.nonce() ? (await this.api('favs')).stations : store.get('kabradioObl', []); this.oblS = L.filter(dobra); for (const s of this.oblS) { this.obl.add(s.id); this.podla.set(s.id, s); } } catch (e) { this.oblN = 0; } }
    if (!this.krN) { this.krN = 1; this.krajiny([[cc, 1]]); try { this.krajiny((await this.api('countries')).countries || []); } catch (e) { this.krN = 0; } }
    this.kresliZoznam();
  }
  krajiny(L) { const K = [...new Set(['SK', 'CZ', this.cc, ...L.map((q) => q[0])])].filter((k) => /^[A-Z]{2}$/.test(k)), h = K.slice(0, 2), z = K.slice(2).map((k) => [k, krajina(k)]).sort((a, b) => a[1].localeCompare(b[1], 'sk')); this.sel.textContent = ''; for (const [k, n] of [...h.map((k) => [k, krajina(k)]), ...z]) this.sel.append(new Option(n, k, false, k === this.cc)); }
  zoznam() { const L = this.filt === 'oblubene' ? this.oblS : this.kr[this.cc] || [], q = bez(this.hlad.trim()); return q ? L.filter((s) => bez(s.name + ' ' + s.genre + ' ' + s.city).includes(q)) : L; }
  kresliZoznam() {
    if (!this.otvorene) return; const e = this.h.esc, L = this.zoznam(); for (const b of this.el.querySelectorAll('[data-f]')) b.setAttribute('aria-pressed', String(b.dataset.f === this.filt)); this.sel.hidden = this.filt === 'oblubene';
    this.ul.innerHTML = L.length ? L.slice(0, 300).map((s) => `<li><button type="button" class="s" data-s="${s.id}"${this.st && s.id === this.st.id ? ' aria-current="true"' : ''}><b>${e(s.name)}</b>${s.genre || s.city ? `<small>${e([s.genre, s.city].filter(Boolean).join(', '))}</small>` : ''}</button><button type="button" class="o" data-o="${s.id}" aria-label="Obľúbená stanica ${e(s.name)}" aria-pressed="${this.obl.has(s.id)}">${ik('hv')}</button></li>`).join('') + (L.length > 300 ? '<li class="nic">Je ich viac, použi hľadanie.</li>' : '') : `<li class="nic">${this.chyba && this.filt !== 'oblubene' ? e(this.chyba) : this.hlad.trim() ? 'Takú stanicu zoznam nemá.' : this.filt === 'oblubene' ? 'Zatiaľ nemáš obľúbené stanice. Pridáš ich hviezdičkou.' : this.kr[this.cc] ? 'V tejto krajine teraz nie je žiadna stanica.' : 'Načítavam stanice…'}</li>`;
  }
  async oblub(id) {
    const s = this.podla.get(id), on = !this.obl.has(id), { cfg, store, toast } = this.h; if (!s) return; const daj = (v) => { if (v) { this.obl.add(id); this.oblS = [s, ...this.oblS.filter((q) => q.id !== id)]; } else { this.obl.delete(id); this.oblS = this.oblS.filter((q) => q.id !== id); } this.kresliZoznam(); }; daj(on);
    if (!(cfg && cfg.nonce && cfg.nonce())) return store.set('kabradioObl', this.oblS); try { await this.api('favs', { id, on: on ? 1 : 0 }); } catch (e) { daj(!on); toast('Obľúbená stanica sa neuložila, skús to znova.', 'bad'); }
  }

  // ---------------------------------------------------------------- ovládanie
  prepni() { if (this.otvorene) this.zavri(); else this.otvor(); }
  otvor() { const { h } = this; if (!h.S.run) return; this.el.hidden = false; h.app.classList.add('mt-ckr'); h.odomkni(); h.snd.click(0.25, 'prep'); this.hlas.value = h.snd.sk.hudbar; this.tN = 0; this.kresli(); this.nacitaj(); const c = this.ul.querySelector('[aria-current]'); if (c) this.ul.scrollTop = c.offsetTop - 60; }
  zavri() { if (this.el.hidden) return; this.el.hidden = true; this.h.app.classList.remove('mt-ckr'); this.inp.blur(); this.h.mysou(); }
  akcia(a) {
    const { h } = this; if (a === 'zavri') return this.zavri(); h.snd.click(0.3, 'prep');
    if (a === 'vozne') { if (this.cudzi()) this.pocuvaj(!this.poc); else { this.vozne = !this.vozne; h.store.set('kabradioVozne', this.vozne ? 1 : 0); h.zmena(); if (this.vozne && this.zap) h.toast('Rádio hrá aj vo vozňoch, počujú ho všetci cestujúci.', 'ok'); } }
    if (a === 'zap') { if (this.zap) this.zapni(0); else if (this.st) this.zapni(1); else { const L = this.kr[this.cc]; if (L && L.length) this.vyber(L[0].id); else h.toast('Najprv vyber stanicu zo zoznamu.'); } }
    if (a === 'pred' || a === 'dalsia') { const Z = this.zoznam(), L = Z.length ? Z : this.kr[this.cc] || []; if (L.length) { const i = L.findIndex((s) => this.st && s.id === this.st.id), n = a === 'pred' ? (i < 0 ? L.length - 1 : (i - 1 + L.length) % L.length) : (i + 1) % L.length; this.vyber(L[n].id); } }
    this.t = 1; this.kresli();
  }
  zapni(on) { this.zap = !!on; this.pok = 0; this.stav = ''; this.t = 1; if (!on) this.stop(); this.h.zmena(); this.kresli(); }
  vyber(id) { const s = this.podla.get(id); if (!s) return; if (this.cudzi()) return this.h.toast('Vo vlaku iného hráča vyberá stanicu rušňovodič.'); this.st = { id: s.id, type: 'radio', name: s.name, stream: s.stream, hls: s.hls, genre: s.genre }; this.h.store.set('kabradio', this.st); this.skladba = ''; this.tN = 0; this.zapni(1); this.krok(1); this.kresliZoznam(); }
  /** cestujúci vo vlaku iného hráča si hudbu vypne alebo zapne */
  pocuvaj(on) { this.poc = !!on; this.h.store.set('kabradioPoc', on ? 1 : 0); this.t = 1; this.krok(1); }
  /** vlak iného hráča, v ktorom sa hráč vezie */
  cudzi() { if (this.auto) return null; const t = performance.now(); if (t - (this.tH || 0) > 90) { this.tH = t; this.hostT = this.h.host(); } return this.hostT || null; }
  /** názov stanice, ktorú počujú cestujúci vo vlaku; pre rozhovory s nimi */
  voVozni() { const c = this.cudzi(), s = c ? this.podla.get(c.st) : this.zap && this.vozne && this.stav === 'hra' && this.h.osobny() ? this.st : null; return s ? s.name : ''; }
  /** tlačidlo do lišty miesta vo vozni; null = vo vlaku nič nehrá */
  tlacidlo() { const c = this.cudzi(); if (c) return c.st ? { t: this.poc ? 'Vypnúť hudbu' : 'Zapnúť hudbu', f: () => this.pocuvaj(!this.poc) } : null; return this.zap && this.vozne && this.h.osobny() ? { t: 'Rádio', f: () => this.otvor() } : null; }

  // ---------------------------------------------------------------- prehrávanie
  /** hráč nastúpil do auta alebo z neho vystúpil: každé rádio si pamätá, či bolo zapnuté; vlak zatiaľ hrá cestujúcim to, čo hral */
  presadol(auto) { if (this.auto === auto) return; if (auto) this.vonV = this.von(); this.auto = auto; [this.zap, this.ine] = [this.ine, this.zap]; this.pok = 0; this.stav = ''; this.t = 1; this.zavri(); }
  stop() { const a = this.a; this.a = null; this.hra = null; if (this.H) { try { this.H.destroy(); } catch (e) { /* nič */ } this.H = null; } if (a) { a.onplaying = a.onerror = a.onwaiting = a.onended = null; a.pause(); a.removeAttribute('src'); a.load(); } }
  async pusti(s) {
    this.stop(); const a = (this.a = new Audio()); this.hra = s; this.stav = 'cak'; this.tP = performance.now(); a.preload = 'none'; a.volume = 0; this.pevna = a.volume !== 0; /* iPhone hlasitosť meniť nedovolí, dá sa len stíšiť úplne */ this.v = 0;
    const zle = () => { if (this.a !== a) return; this.stav = 'zle'; this.tZ = performance.now(); this.pok = (this.pok || 0) + 1; }; a.onplaying = () => { if (this.a === a) { this.stav = 'hra'; this.pok = 0; this.kresli(); } }; a.onwaiting = () => { if (this.a === a) { this.stav = 'cak'; this.tP = performance.now(); } }; a.onerror = a.onended = zle;
    if (s.hls && !a.canPlayType('application/vnd.apple.mpegurl')) { try { const Hls = await this.nacitajHls(); if (this.a !== a) return; if (!Hls || !Hls.isSupported()) return zle(); const H = (this.H = new Hls()); H.on(Hls.Events.ERROR, (n, d) => { if (d.fatal) zle(); }); H.loadSource(s.stream); H.attachMedia(a); } catch (e) { return zle(); } } else a.src = s.stream;
    a.play().catch((e) => { if (this.a !== a) return; if (e.name === 'NotAllowedError') { this.stav = 'klik'; const f = () => { removeEventListener('pointerdown', f); removeEventListener('keydown', f); if (this.a === a) a.play().catch(zle); }; addEventListener('pointerdown', f); addEventListener('keydown', f); } else if (e.name !== 'AbortError') zle(); });
  }
  nacitajHls() { const u = this.h.cfg && this.h.cfg.hls; if (window.Hls) return Promise.resolve(window.Hls); if (!u) return Promise.resolve(null); return (this.hlsP = this.hlsP || new Promise((ok, zle) => { const s = el('script'); s.src = u; s.onload = () => ok(window.Hls); s.onerror = () => { this.hlsP = null; zle(new Error('hls')); }; document.head.append(s); })); }
  /** čo má práve znieť a ako silno: { s = stanica, k = sila 0 až 1, dnu = sedí pri ňom, rušeň sa stíši } alebo null */
  ciel() {
    const { S, snd, kde } = this.h; if (!S.run || S.havaria || snd.mute) return null; const m = kde(); if (!m) return null; const c = this.cudzi(); if (m.ai && !c) return null; // vlak, ktorý vedie automatika, rádio nemá
    if (c) { if (!c.st || !this.poc) return null; const s = this.podla.get(c.st); if (!s) { this.dohladaj(c.st); return null; } return { s, k: m.typ === 'vozen' ? 0.8 : m.typ === 'kabina' ? 1 : 0, dnu: m.typ !== 'vonku' }; }
    if (!this.zap || !this.st || S.sleduj) return null; if (m.typ === 'auto') return { s: this.st, k: m.k, dnu: true }; const vz = this.vozne && this.h.osobny(); return { s: this.st, k: { kabina: 1, okno: 0.5, vozen: vz ? 0.8 : 0, vonku: 0 }[m.typ], dnu: m.typ === 'kabina' || (m.typ === 'vozen' && vz) };
  }
  /** stanica z vlaku iného hráča, ktorá v načítaných zoznamoch nie je */
  dohladaj(id) { const H = this.hl || (this.hl = new Map()), t = performance.now(); if (t < (H.get(id) || 0)) return; H.set(id, t + 60000); this.api('station?id=' + id).then((s) => { if (dobra(s) && s.id === id) { this.podla.set(id, s); this.t = 1; } }).catch(() => {}); }
  krok(dt) {
    this.model.krok(this); { const m = this.h.S.run && this.h.kde(); this.presadol(!!m && m.typ === 'auto'); } if ((this.t += dt) < 0.1) return; this.t = 0; const { S, snd, toast, esc } = this.h, t = performance.now(), C = this.ciel(), c = this.cudzi();
    if (!S.run && (this.zap || this.ine)) { this.zap = this.ine = false; this.pok = 0; } // nová jazda začne potichu
    if (!S.run && this.otvorene) this.zavri();
    // cestujúci sa dozvie, čo hrá a ako to vypne
    { const k = c && c.st ? c.id + ':' + c.st : ''; if (k !== this.ozn && (!k || this.podla.has(c.st))) { this.ozn = k; if (k && this.poc) toast(`Rušňovodič <b>${esc(c.meno)}</b> pustil do vozňov rádio <b>${esc(this.podla.get(c.st).name)}</b>. Vypneš ho ${this.h.touch ? 'ťuknutím na rádio na pulte alebo vo Funkciách rušňovodiča' : 'v okne rádia, kláves <b>0</b>'}.`); } else if (k && k !== this.ozn) this.dohladaj(c.st); }
    if (!C) { if (this.a) this.stop(); this.stav = this.zap && this.stav === 'nejde' ? 'nejde' : ''; }
    else {
      if (this.ktora !== C.s.id) { this.ktora = C.s.id; this.pok = 0; this.stav = ''; }
      if (this.stav !== 'nejde' && (!this.hra || this.hra.id !== C.s.id)) this.pusti(C.s);
      if (this.stav === 'cak' && t - this.tP > 15000) { this.stav = 'zle'; this.tZ = t; this.pok = (this.pok || 0) + 1; }
      if (this.stav === 'zle') { if (this.pok >= POKUSY) { this.stop(); this.stav = 'nejde'; if (!c) toast(`Stanica <b>${esc(C.s.name)}</b> teraz nevysiela. Vyber inú.`, 'bad'); } else if (t - this.tZ > 2000) { const p = this.pok; this.pusti(C.s); this.pok = p; } }
    }
    // reč, vysielačka, bdelosť a húkačka majú pred hudbou prednosť
    if (this.a) {
      const T = this.h.vysiela() ? 0 : snd.hovori || (snd.pk !== undefined && snd.pk < 0.85) || S.bdel ? 0.18 : snd.h ? 0.5 : 1, out = snd.out ? Math.min(1, snd.out.gain.value / 1.25) : snd.vol, x = Math.max(0, Math.min(1, C.k * T * out * snd.sk.hudbar)); this.v += (x - this.v) * (x < this.v ? 0.6 : 0.25); if (Math.abs(this.v - x) < 0.01) this.v = x; if (this.pevna) { const m = C.k < 0.3 || T < 0.3 || !out || !snd.sk.hudbar; if (this.a.muted !== m) this.a.muted = m; } else this.a.volume = this.v;
    }
    snd.podRadiom(!!(C && C.dnu && this.a && this.stav === 'hra')); if (this.otvorene) { this.kresli(); if (t > (this.tN || 0)) { this.tN = t + 30000; this.coHra(); } }
  }
  coHra() { const c = this.cudzi(), id = c ? c.st : this.zap && this.st ? this.st.id : 0; if (!id) { this.skladba = ''; return; } this.api('now?id=' + id).then((j) => { const d = this.cudzi(); if ((d ? d.st : this.st && this.st.id) === id) { this.skladba = String(j.now || '').slice(0, 160); this.kresli(); } }).catch(() => {}); }
  kresli() {
    if (!this.otvorene) return; const c = this.cudzi(), s = c ? this.podla.get(c.st) : this.st, on = c ? !!c.st && this.poc : this.zap, os = !c && this.h.osobny(), daj = (e, t) => { if (e.textContent !== t) e.textContent = t; };
    daj(this.nazov, s ? s.name : c ? 'Vo vlaku teraz nič nehrá' : 'Vyber si stanicu'); const st = { cak: 'Ladím stanicu…', zle: 'Ladím stanicu…', nejde: 'Stanica teraz nevysiela, vyber inú.', klik: 'Ťukni kamkoľvek a rádio začne hrať.' }[on ? this.stav : ''];
    daj(this.popis, c ? (c.st ? (this.poc ? st || this.skladba || `Vyberá rušňovodič ${c.meno}` : 'Hudbu máš vypnutú') : 'Hudbu do vozňov púšťa rušňovodič.') : on ? st || this.skladba || 'Hrá naživo' : 'Vypnuté');
    this.ov.hidden = this.vyb.hidden = !!c; daj(this.tlZap.lastChild, this.zap ? 'Vypnúť' : 'Zapnúť'); this.tlZap.setAttribute('aria-pressed', String(this.zap)); this.tlVoz.hidden = c ? !c.st : this.auto; this.tlVoz.disabled = !c && !os; daj(this.tlVoz, c ? (this.poc ? 'Vypnúť hudbu' : 'Zapnúť hudbu') : !os ? 'Tento vlak nemá vozne pre cestujúcich' : this.vozne ? 'Hrá aj vo vozňoch' : 'Pustiť aj do vozňov'); this.tlVoz.setAttribute('aria-pressed', String(!c && os && this.vozne));
  }
}
