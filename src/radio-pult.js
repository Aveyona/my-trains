// Vysielačka na pulte výpravcu: príkazy, upozornenia, správy, trasa, misia a hlas pre vlaky, ktoré vedú hráči. Server: mytn_vys_dis v includes/vysielacka.php.
// Misia ide doterajšou správou (online.trasa), odmenu počíta server. Trasu cez viac staníc sem posiela plánovač pultu: online.vysielac.trasa(id, { P, ciel, km }). Pult sám kreslia pult-panel.js a pult-schema.js.
import { DRUHY, odhad, suma } from './misie.js';
import { RadioZvuk } from './radio-zvuk.js';
/** rovnaké kľúče a texty má MYTN_VYS_PRIKAZY v includes/vysielacka.php */
export const PRIKAZY_V = { odchod: ['Povoliť odchod', 'Odchod povolený, šťastnú cestu.'], chod: ['Pokračovať', 'Cesta je voľná, pokračujte v jazde.'], stoj: ['Zastaviť pred návestidlom', 'Zastavte pred najbližším návestidlom a čakajte na povolenie.'], stanica: ['Zastaviť v stanici', 'V najbližšej stanici zastavte a čakajte na ďalší príkaz.'], r40: ['Najviac 40 km/h', 'Znížte rýchlosť na 40 km/h.'], r80: ['Najviac 80 km/h', 'Znížte rýchlosť na 80 km/h.'], rkon: ['Koniec obmedzenia', 'Obmedzenie rýchlosti skončilo, pokračujte traťovou rýchlosťou.'], uvolni: ['Uvoľniť koľaj', 'Uvoľnite koľaj, za vami ide ďalší vlak.'], ohlas: ['Ohlásiť polohu', 'Ohláste, kde ste a v akom stave je vlak.'] };
/** rovnaké kľúče a texty má MYTN_VYS_UPOZ v includes/vysielacka.php */
export const UPOZ_V = { zver: ['Zver', 'Pozor, zver pri trati. Choďte opatrne a trúbte.'], prekazka: ['Prekážka', 'Pozor, prekážka na trati. Buďte pripravení zastaviť.'], osoby: ['Ľudia pri trati', 'Pozor, osoby v blízkosti trate. Choďte opatrne a trúbte.'], nehoda: ['Nehoda', 'Pozor, na trati je nehoda. Buďte pripravení zastaviť.'], praca: ['Práce na trati', 'Pozor, na trati sa pracuje. Znížte rýchlosť a trúbte.'], pocasie: ['Zlé počasie', 'Pozor, zhoršené počasie. Prispôsobte rýchlosť viditeľnosti.'], zdrz: ['Zdržanie', 'Počítajte so zdržaním v najbližšej stanici.'] };
const LIMIT = { r40: 40, r80: 80 }, CAKA = 90000, kmT = (d) => (d / 1000).toFixed(d < 10000 ? 1 : 0).replace('.', ',') + ' km', el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; if (t === 'button') e.type = 'button'; return e; };

export class RadioPult {
  /** o = Online, r = Vysielacka */
  constructor(o, r) {
    o.vysielac = this; Object.assign(this, { o, r, komu: 0, lim: new Map(), nove: 0, podpis: '', snd: null }); this.rz = new RadioZvuk(this.snd = { c: null, repro: 1, g: {} });
    const tl = (this.tl = el('button', 'mt-rvt', 'Vysielačka')), e = (this.el = el('div', 'mt-vtr mt-rv')); tl.hidden = e.hidden = true; e.setAttribute('aria-label', 'Vysielačka výpravcu');
    e.innerHTML = '<div class="vh"><b>Vysielačka</b><button type="button" data-r="x">Zavrieť</button></div><label>Komu<select></select></label><small class="stv"></small><button type="button" class="hov" hidden>Podrž a hovor</button><div class="log" role="log"></div><form><input type="text" maxlength="160" autocomplete="off" enterkeyhint="send" aria-label="Správa rušňovodičovi" placeholder="Napíš správu"><button>Poslať</button></form><div class="kar" role="tablist"><button type="button" role="tab" data-k="p">Príkazy</button><button type="button" role="tab" data-k="u">Upozornenia</button><button type="button" role="tab" data-k="t">Trasa a misia</button></div><div class="sk"></div>';
    o.O('bok').parentNode.append(tl, e); const q = (s) => e.querySelector(s); Object.assign(this, { sel: q('select'), stv: q('.stv'), hov: q('.hov'), log: q('.log'), inp: q('input'), sk: q('.sk') });
    tl.onclick = () => this.otvor(); o.map.addEventListener('click', (ev) => { const b = ev.target.closest('[data-rad]'); if (b) this.otvor(+b.dataset.rad); }); e.addEventListener('click', (ev) => this.klik(ev)); q('form').onsubmit = (ev) => { ev.preventDefault(); const t = this.inp.value.trim(); if (t) this.posli({ druh: 'text', text: t }).then((ok) => { if (ok) this.inp.value = ''; }); };
    this.sel.onchange = () => { this.komu = +this.sel.value; if (this.komu > 0) this.vyber(this.komu); this.kresli(); if (this.r.hlasky) this.r.hlasky.prihlas(); };
    e.addEventListener('change', (ev) => { if (ev.target.dataset.i !== 'cst') return; const v = ev.target.value.trim().toLowerCase(), s = o.st.findIndex((x) => x.name.toLowerCase() === v); if (s < 0) { if (v) o.h.toast('Takú stanicu nepoznám. Vyber ju zo zoznamu.', 'bad'); return; } this.vyber(this.komu); o.vyberStan(s); this.kresli(); });
    const H = () => this.r.hlasky, b = this.hov; b.addEventListener('pointerdown', (ev) => { ev.preventDefault(); this.zapni(); try { b.setPointerCapture(ev.pointerId); } catch (x) { /* nič */ } H().stlac(); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, () => H() && H().pusti()); b.addEventListener('contextmenu', (ev) => ev.preventDefault()); this.karta('p');
  }
  get dis() { return this.o.rezim === 'dispecer' && !this.o.map.hidden; }
  get zivy() { return this.dis; }
  get otvorena() { return !this.el.hidden; }
  hrac(id = this.komu) { return this.o.hraci.find((q) => q.id === id && q.id !== this.o.cfg.id); }
  /** zvuk pultu: hra má v riadení premávky zvuk zastavený */
  zapni() {
    const s = this.snd, z = this.r.snd; if (!s.c) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const c = (s.c = new A()), b = c.createBuffer(1, c.sampleRate * 5, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; s.buf = b; for (const k of ['radio', 'hlas']) { s.g[k] = c.createGain(); s.g[k].connect(c.destination); } }
    s.repro = z.repro; for (const k of ['radio', 'hlas']) s.g[k].gain.value = (z.vol ?? 0.7) * ((z.sk && z.sk[k]) ?? 1); if (s.c.state === 'suspended') s.c.resume().catch(() => {});
  }
  otvor(id) { if (!this.dis) return; this.zapni(); const { plan } = this.o; if (plan && plan.trasa && plan.trasa.otvoreny) plan.trasa.skry(); this.el.hidden = false; this.nove = 0; const v = id || (this.hrac(this.o.vyb) ? this.o.vyb : this.komu); this.komu = v; if (v > 0) this.vyber(v); this.kresli(); if (this.r.hlasky) this.r.hlasky.prihlas(); this.log.scrollTop = 1e6; }
  zavri() { this.el.hidden = true; if (this.r.hlasky) this.r.hlasky.pusti(); this.tik(); }
  /** vybraný vlak je vybraný aj na pulte */
  vyber(id) { const o = this.o; if (o.vyb === id || !this.hrac(id)) return; o.vyb = id; o.vybV = 0; o.vStan = -1; o.vTrasa = null; o.zoznam(true); o.kresli(); }
  tik() {
    const d = this.dis; if (!d) { if (!this.tl.hidden || this.otvorena) { this.tl.hidden = this.el.hidden = true; if (this.r.hlasky) this.r.hlasky.pusti(); } return; } this.tl.hidden = this.otvorena; this.tl.textContent = this.nove ? `Vysielačka (${this.nove})` : 'Vysielačka'; this.tl.classList.toggle('nove', !!this.nove);
    const { plan } = this.o; if (this.otvorena && plan && plan.trasa && plan.trasa.otvoreny) this.el.hidden = true; if (this.otvorena) { if (this.o.vyb && this.o.vyb !== this.komu && this.hrac(this.o.vyb) && this.o.vyb !== this.bol) { this.komu = this.o.vyb; if (this.r.hlasky) this.r.hlasky.prihlas(); } this.kresli(); } this.bol = this.o.vyb;
  }
  /** odkiaľ hovorí výpravca: vybraný vlak, inak otvorená stanica */
  kde() { const q = this.hrac(), s = this.o.st[this.stanica()]; return q ? [q.d.x, q.d.y] : s ? [s.lon / 1e7, s.lat / 1e7] : null; }
  /** stanica, ktorú výpravca práve riadi podľa servera; -1 = dohliada na celé Slovensko */
  stanica() { const v = (this.o.vyp || []).find((q) => q.id === this.o.cfg.id); return v && v.st >= 0 ? v.st : -1; }
  vysiela(s) { this.hov.textContent = s && s.ja ? '● Vysielaš' : s ? 'Hovorí ' + s.t : 'Podrž a hovor'; this.hov.classList.toggle('ja', !!(s && s.ja)); this.hovori = s && !s.ja ? s.t : ''; }

  // ---------------------------------------------------------------- okno
  karta(k) { this.kar = k; for (const b of this.el.querySelectorAll('[data-k]')) b.setAttribute('aria-selected', String(b.dataset.k === k)); this.podpis = ''; if (this.otvorena) this.kresli(); }
  klik(ev) {
    const b = ev.target.closest('button'); if (!b) return; const d = b.dataset; if (d.r === 'x') this.zavri(); else if (d.k) this.karta(d.k); else if (d.p) this.prikaz(d.p); else if (d.u) this.posli({ druh: 'upoz', kluc: d.u });
    else if (d.t) { this.vyber(this.komu); const T = this.o.vTrasa; if (!T) return; if (d.t === 'trasa') return void this.trasa(this.komu, { P: [this.o.vStan], ciel: this.o.vStan, km: T[T.length - 1].d / 1000 }); this.o.trasa('misia'); this.o.h.toast('Ponuka misie je odoslaná, čaká sa na odpoveď.', 'ok'); this.kresli(); } else if (d.odp) { this.komu = +d.odp; this.vyber(this.komu); this.kresli(); this.inp.focus(); }
    else if (d.stlm) this.r.chat.stlm(+d.stlm, 1).then(() => this.o.h.toast('Tohto hráča už nebudeš počuť. Zrušíš to v nastavení vysielačky vo vlaku.'), (e) => this.o.h.toast(this.o.h.esc(e.message), 'bad')); else if (d.nahlas) this.r.chat.nahlas(+d.nahlas).then(() => this.o.h.toast('Správa je nahlásená správcovi. Ďakujeme.', 'ok'), (e) => this.o.h.toast(this.o.h.esc(e.message), 'bad'));
  }
  kresli() {
    const { o } = this, H = o.hraci.filter((q) => q.id !== o.cfg.id), st = this.stanica(); if (this.komu > 0 && !H.some((q) => q.id === this.komu)) this.komu = 0; if (this.komu === -1 && st < 0) this.komu = 0;
    const V = [[0, H.length ? `Všetky vlaky hráčov (${H.length})` : 'Teraz nejazdí žiadny hráč'], ...(st >= 0 ? [[-1, 'Vlaky pri stanici ' + o.meno(st)]] : []), ...H.map((q) => [q.id, `${q.d.vlak || 'vlak bez čísla'} · ${q.meno}`])], vs = JSON.stringify(V); if (vs !== this.vS && document.activeElement !== this.sel) { this.vS = vs; this.sel.textContent = ''; for (const [v, t] of V) { const x = el('option', '', t); x.value = String(v); this.sel.append(x); } } if (this.sel.value !== String(this.komu)) this.sel.value = String(this.komu);
    const q = this.hrac(), l = q && this.lim.get(q.id), v = q ? Math.round(Math.abs(q.d.v) * 3.6) : 0; this.stv.textContent = !q ? '' : (q.d.stoji >= 0 && v < 1 ? 'Stojí v stanici ' + o.meno(q.d.stoji) : `Ide ${v} km/h` + (q.d.st >= 0 ? ', smer ' + o.meno(q.d.st) : '')) + (l ? `, prikázaných najviac ${l} km/h` : ''); this.stv.classList.toggle('zle', !!l && v > l + 5);
    const hl = this.r.hlasky, novy = o.kol.novy && o.kol.novy(12); this.hov.hidden = !(hl && novy && (hl.hotovy || hl.zac)); this.kresliLog(); const zle = !H.length; this.inp.disabled = zle; this.el.querySelector('form button').disabled = zle;
    const T = o.vTrasa && o.vyb === this.komu ? o.vTrasa[o.vTrasa.length - 1].d : 0, s = [this.kar, this.komu, zle, o.vStan, T, q && q.d.voz && q.d.voz.length, q && q.rezim].join('|'); if (s === this.podpis || (this.sk.contains(document.activeElement) && document.activeElement.tagName === 'INPUT')) return; this.podpis = s; this.sk.textContent = ''; this.sk.className = 'sk ' + this.kar;
    if (this.kar !== 't') { const p = this.kar === 'p'; if (p && !q) this.sk.append(el('p', '', 'Príkaz sa dáva vždy jednému vlaku. Vyber ho hore alebo na pulte.')); for (const [k, [n, t]] of Object.entries(p ? PRIKAZY_V : UPOZ_V)) { const b = el('button', '', n); b.dataset[p ? 'p' : 'u'] = k; b.title = t; b.disabled = p ? !q : zle; this.sk.append(b); } return; }
    if (!q) return void this.sk.append(el('p', '', 'Vyber vlak, ktorému chceš dať trasu alebo misiu.')); const L = el('label', '', 'Cieľová stanica'), i = el('input'), D = el('datalist'); i.dataset.i = 'cst'; i.placeholder = 'Napíš názov alebo ťukni na pult'; i.value = o.vStan >= 0 ? o.meno(o.vStan) : ''; D.id = 'mt-rvst'; i.setAttribute('list', D.id); if (!this.stO) { this.stO = document.createDocumentFragment(); for (const x of o.st) { const y = el('option'); y.value = x.name; this.stO.append(y); } } D.append(this.stO.cloneNode(true)); L.append(i, D); this.sk.append(L);
    if (o.vStan >= 0 && !T) this.sk.append(el('p', 'zle', 'Týmto smerom sa tam vlak bez obrátenia nedostane.')); const daj = (k, t) => { const b = el('button', k === 'misia' ? 'main' : '', t); b.dataset.t = k; b.disabled = !T; this.sk.append(b); }; daj('trasa', T ? `Poslať trasu, ${kmT(T)}` : 'Poslať trasu'); if (T) { const dr = o.typMisie(q.d.voz, o.vTrasa), z = odhad(dr, T); daj('misia', `Ponúknuť misiu: ${DRUHY[dr].n}, ${suma(z.eur)}, ${z.xp} XP`); } else daj('misia', 'Ponúknuť misiu'); this.sk.append(el('p', '', 'Rušňovodič trasu alebo misiu prijme či odmietne, odpoveď uvidíš vyššie. Odmenu určuje hra.'));
  }
  kresliLog() {
    const L = this.o.log, now = Date.now(), s = JSON.stringify(L.map((l) => [l[0], l[1], l[2], l[3] && [l[3].stav, l[3].cas && now - l[3].cas > CAKA]])); if (s === this.lS) return; this.lS = s; const dole = this.log.scrollTop + this.log.clientHeight > this.log.scrollHeight - 30; this.log.textContent = ''; if (!L.length) this.log.append(el('p', 'nic', 'Zatiaľ ticho.'));
    for (const [t, kto, text, m] of L) { const p = el('p', kto === 'Ty' ? 'ja' : ''); p.append(el('small', '', `${t} ${kto}`), text); if (m && m.cas) p.append(el('i', m.stav || '', m.stav === 'ok' ? '✓ Prijal' : m.stav === 'nie' ? '✕ Odmietol' : now - m.cas > CAKA ? 'Bez odpovede' : 'Čaká na potvrdenie')); if (m && m.od) { const d = el('span', 'moz'); for (const [k, v, n] of [['odp', m.od, 'Odpovedať'], ['stlm', m.od, 'Stlmiť'], ['nahlas', m.id, 'Nahlásiť']]) { const b = el('button', '', n); b.dataset[k] = v; d.append(b); } p.append(d); } this.log.append(p); } if (dole) this.log.scrollTop = 1e6;
  }

  // ---------------------------------------------------------------- posielanie a príjem
  prikaz(k) {
    const q = this.hrac(); if (!q) return; this.posli({ druh: 'prikaz', kluc: k }).then((ok) => {
      if (!ok) return; if (LIMIT[k]) this.lim.set(q.id, LIMIT[k]); else if (k === 'rkon') this.lim.delete(q.id); const K = this.o.kol, s = K.spoj && K.spoj(); if (s && (k === 'stoj' || k === 'chod' || k === 'odchod')) s.posli({ k: 'vyp', id: q.id, kom: k === 'stoj' ? 'drz' : 'pust' }); // so serverom premávky ho podrží aj návestidlo
    });
  }
  /** trasa pre hráča id: P = stanice v poradí, posledná je cieľ */
  trasa(id, { P, ciel, km }) { const S = P[P.length - 1] === ciel ? P : [...P, ciel], o = this.o; if (id !== this.komu) { this.komu = id; } return this.posli({ druh: 'trasa', P: S.slice(0, 11).concat(S.length > 11 ? [ciel] : []) }, `trasa do stanice ${o.meno(ciel)}${S.length > 1 ? ' cez ' + S.slice(0, -1).map((s) => o.meno(s)).join(', ') : ''}${km ? ', ' + kmT(km * 1000) : ''}`); }
  async posli(b, popis) {
    const { o, r } = this; if (this.ide) return false; this.ide = 1; const id = this.komu, q = this.hrac(), kam = q ? q.d.vlak || q.meno : id === -1 ? 'Vlaky pri stanici ' + o.meno(this.stanica()) : 'Všetky vlaky'; this.zapni();
    try { const j = await r.chat.dispecer({ ...b, komu: q ? q.id : 0, ...(id === -1 ? { st: 1 } : {}) }); o.zapis('Ty', `${kam}: ${popis || j.text}`); const l = o.log[o.log.length - 1]; if (b.druh === 'prikaz' || b.druh === 'trasa') l[3] = { id: j.id, cas: Date.now() }; if (!j.pocet) o.h.toast('Správu teraz nikto nepočul.'); if (!this.rz.on) { this.rz.zacni({ ja: 1 }); setTimeout(() => { if (!r.ide && !(r.hlasky && r.hlasky.ja)) this.rz.koniec(); }, 350); } this.kresli(); this.log.scrollTop = 1e6; return true; } catch (e) { o.h.toast(o.h.esc(e.message), 'bad'); return false; } finally { this.ide = 0; }
  }
  /** správa od rušňovodiča alebo potvrdenie príkazu */
  prisla(m) {
    const { o, r } = this, v = r.chat.vlak(m.od), kto = (v ? v + ', ' : '') + m.meno; if (m.typ === 'vyso') { const l = o.log.find((x) => x[3] && x[3].id === m.ciel && x[3].cas); if (l) l[3].stav = /^Rozumiem/.test(m.text) ? 'ok' : 'nie'; else o.zapis(kto, m.text); if (m.text !== 'Rozumiem.') { o.h.toast(`<b>${o.h.esc(kto)}</b> príkaz alebo trasu neprijal.`, 'bad'); this.lim.delete(m.od); } }
    else { if (r.chat.vyp || r.chat.stlmeni.some((q) => q.id === m.od)) return; o.zapis(kto, m.text); o.log[o.log.length - 1][3] = { od: m.od, id: m.ciel }; if (!this.otvorena) { this.nove++; o.h.toast(`<b>${o.h.esc(kto)}:</b> ${o.h.esc(m.text)}`); } if (o.h.store ? o.h.store.get('radioCitaj', 1) : r.h.store.get('radioCitaj', 1)) r.hovor(m.text, { kto: 'hráč ' + m.od }); }
    this.zapni(); if (!this.rz.on) this.rz.sprava(); this.tik();
  }
}
