// Vysielačka vo vlaku: rozhovor s výpravcom (radio-prikazy.js), hlásenia staníc (radio-trat.js) a správy medzi vlakmi (radio-chat.js).
// Hlásenia číta slovenský hlas prehliadača, každý účastník má iný. Keď hlas chýba, zaznie krátka nahrávka (rozhlas.js).
import { ponuka, V, vyp } from './radio-prikazy.js';
import { stav, zaVlakom } from './radio-stav.js';
import { HlaseniaTrate } from './radio-trat.js';
import { RadioZvuk } from './radio-zvuk.js';
import { RadioHlas } from './radio-hlas.js';
import { cestaStanic } from './cestovny.js';
import { RadioPult } from './radio-pult.js';
import { RadioChat, RYCHLE, ZNAKOV } from './radio-chat.js';

const DRUHY = { Os: 'osobný vlak', REX: 'regionálny expres', Zr: 'zrýchlený vlak', RRR: 'rýchlik', R: 'rýchlik', Ex: 'expres', EC: 'Eurosity', IC: 'Intersity', SC: 'Supersity', EN: 'nočný vlak', Pn: 'nákladný vlak', Lv: 'rušňový vlak', Sl: 'služobný vlak' };
const sklon = (n, a, b, c) => (n === '1' ? a : /^[234]$/.test(n) ? b : /,/.test(n) ? b === 'metre' ? 'metra' : b === 'kilometre' ? 'kilometra' : c : c);
/** text pre hlas: čísla vlakov po dvojiciach, jednotky a skratky slovami */
export function citaj(t) {
  const po2 = (n) => (n.length < 4 ? n : n.length === 4 ? n.slice(0, 2) + ' ' + n.slice(2) : n.slice(0, 2) + ' ' + n.slice(2)).replace(/ 0(\d)/g, ' nula $1'), J = [['km/h', 'kilometer za hodinu', 'kilometre za hodinu', 'kilometrov za hodinu'], ['km', 'kilometer', 'kilometre', 'kilometrov'], ['min', 'minúta', 'minúty', 'minút'], ['ms', 'milisekunda', 'milisekundy', 'milisekúnd'], ['m', 'meter', 'metre', 'metrov'], ['t', 'tona', 'tony', 'ton'], ['s', 'sekunda', 'sekundy', 'sekúnd'], ['€', 'euro', 'eurá', 'eur']];
  t = t.replace(/(\d)[\u00a0\u202f ](?=\d{3}[\u00a0\u202f ]?(€|km|m|t|kg|XP)(?![a-záéíýž]))/g, '$1').replace(/[Vv]lak (?=(Os|REX|Zr|RRR|R|Ex|EC|IC|SC|EN|Pn|Lv|Sl) \d)/g, '').replace(/\b(Os|REX|Zr|RRR|R|Ex|EC|IC|SC|EN|Pn|Lv|Sl) (\d{2,6})\b/g, (q, d, n) => DRUHY[d] + ' ' + po2(n)).replace(/\b(\d{1,2}):(\d{2})\b/g, (q, h, m) => +h + ' hodín' + (+m ? ' ' + +m + ' minút' : ''));
  for (const [z, a, b, c] of J) t = t.replace(new RegExp('(\\d+(?:,\\d+)?)[\\u00a0\\u202f ]?' + z + '(?![\\wáäčďéíĺľňóôŕšťúýž/])', 'g'), (q, n) => n + ' ' + sklon(n, a, b, c)); return t.replace(/\bXP\b/g, 'bodov skúseností').replace(/[🚂<>]/gu, '');
}
/** ktorá nahrávka zastúpi správu, keď prehliadač nemá slovenský hlas */
export const nahrada = (t) => ([[/okamžite zastavte|prešli ste cieľ/i, 'r_stoj'], [/bez povolenia/, 'r_bez'], [/nesprávnej koľaji/, 'r_zla'], [/prejazdná/, 'r_volna'], [/čakajte|vyčkajte/i, 'r_cakaj'], [/nehoda|havári/i, 'r_nehoda'], [/odchod.* povolen/, 'r_odchod'], [/cieľovej stanici/, 'r_ciel'], [/cesta je postavená|staviam vlakovú cestu/, 'r_postav'], [/vchod voľný/, 'r_vchod'], [/^rozumiem|, rozumiem/i, 'r_rozum']].find(([r]) => r.test(t)) || [0, 'r_sprava'])[1];

const POSL = 14000, RIADKOV = 14, el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; if (t === 'button') e.type = 'button'; return e; };

/** cesta od vlaku cez stanice P v poradí bez obrátenia, tvar ako cestaStanic; null = nedá sa */
export function cestaCez(o, P) { const u = o.m && o.uzolVpredu(); if (!u || !P.length) return null; let C = [{ k: u.k, d: 0 }]; for (const s of P) { const z = C[C.length - 1]; if (z.k >> 1 === s) continue; const c = cestaStanic(o.m.g, z.k, s); if (!c) return null; C = C.concat(c.slice(1).map((q) => ({ k: q.k, d: q.d + z.d }))); } return C.length > 1 ? C : null; }

export class Vysielacka {
  constructor(app, snd, ctx) {
    this.snd = snd; this.rz0 = new RadioZvuk(snd); this.ctx = ctx; this.rad = []; this.ide = null; this.h = null; this.chat = null; this.trat = new HlaseniaTrate(); this.karta = 'vyp'; this.komu = 0; this.cuv = null; this.c = null; this.podpis = ''; try { window.speechSynthesis.getVoices(); } catch (e) { /* bez hlasu */ }
    const e = (this.el = el('div', 'mt-radio')); e.hidden = true; e.innerHTML = '<div class="hlv"><i class="led" aria-hidden="true"></i><b>Vysielačka</b><button type="button" data-r="nast" aria-label="Nastavenie vysielačky" aria-expanded="false">⚙</button><button type="button" data-r="x" aria-label="Zavrieť vysielačku">✕</button></div><div class="disp" aria-hidden="true"><span></span><em></em></div><div class="log" role="log"></div><div class="kar" role="tablist"><button type="button" role="tab" data-kar="vyp">Výpravca</button><button type="button" role="tab" data-kar="vlaky">Vlaky</button></div><div class="tl"></div><div class="vl"><button type="button" class="hov" hidden>Podrž a hovor</button><div class="komu"></div><div class="ry"></div><form><input type="text" maxlength="' + ZNAKOV + '" autocomplete="off" enterkeyhint="send" aria-label="Správa vlakom" placeholder="Napíš správu"><button>Poslať</button></form><small></small></div><div class="nas" hidden></div>';
    this.tab = el('div', 'mt-vysiela'); this.tab.hidden = true; this.tab.setAttribute('role', 'status'); app.append(e, this.tab); const q = (s) => e.querySelector(s); Object.assign(this, { log: q('.log'), tl: q('.tl'), vl: q('.vl'), nas: q('.nas'), inp: q('input'), pozn: q('.vl small') });
    for (const [k, [n, t]] of Object.entries(RYCHLE)) { const b = el('button', '', n); b.dataset.ry = k; b.title = t; q('.ry').append(b); }
    e.addEventListener('click', (ev) => this.klik(ev)); q('form').onsubmit = (ev) => { ev.preventDefault(); this.posli({ text: this.inp.value }); };
    this.inp.addEventListener('keydown', (ev) => { ev.stopPropagation(); if (ev.key === 'Escape') { ev.preventDefault(); this.inp.blur(); } }); e.addEventListener('wheel', (ev) => ev.stopPropagation(), { passive: true });
    addEventListener('keydown', (ev) => this.klaves(ev)); this.prepni('vyp');
  }
  /** hráč riadi premávku a má otvorený pult: zvuk hry je vtedy zastavený, vysielačka má na pulte vlastný */
  get naPulte() { return !!(this.pult && this.pult.zivy); }
  get rz() { return this.naPulte ? this.pult.rz : this.rz0; }
  /** zapojenie do hry: údaje pre radio-stav.js a navyše cfg, store, toast, dist, jazdi() = jazda na obrazovke, odomkni() = uvoľní myš, ja() = [dĺžka, šírka] */
  pripoj(h) {
    this.h = h; this.chat = new RadioChat(h.cfg, () => { const o = h.online(); return o ? o.hraci : []; }, h.ja); this.chat.dis = () => { const o = h.online(); return (o && o.vyp) || []; }; if (h.cfg) this.chat.volaj({ akcia: 'stav' }).catch(() => {}); if (h.cfg && h.spoj) this.zapojHlas(h); this.tik(); this.casovac = setInterval(() => this.tik(), 500); return this;
  }
  /** hlas medzi vlakmi: h.spoj() vracia spojenie so serverom premávky */
  zapojHlas(h) {
    const R = this, H = (this.hlasky = new RadioHlas({ spoj: () => { const s = h.spoj(); if (s) s.hlas = H; return s; }, volaj: (b) => this.chat.volaj(b), get snd() { return R.naPulte ? R.pult.snd : R.snd; }, get rz() { return R.rz; }, kde: () => (this.naPulte ? this.pult.kde() : null), sila: (id) => { const q = this.chat.okolie().find((x) => x.id === id); return q ? Math.min(0.9, q.d / 15000) : 0.3; }, zap: () => !!h.store.get('radioHlas', 1), jazdi: () => h.jazdi() || this.naPulte, meno: (id) => { const y = this.chat.vypravcovia().find((x) => x.id === id); if (y) return 'výpravca ' + y.meno; const q = h.online().hraci.find((x) => x.id === id), v = this.chat.vlak(id); return q ? (v ? v + ' · ' : '') + q.meno : 'iný vlak'; }, toast: (t, c) => h.toast(h.esc(t), c), stlmeni: () => this.chat.stlmeni.map((q) => q.id), zmena: (s) => this.vysiela(s) })), b = this.el.querySelector('.hov');
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) { /* nič */ } H.stlac(); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, () => H.pusti()); b.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  /** kláves na hovorenie: on = stlačený */
  hovorit(on) { if (!this.hlasky) return; if (on) this.hlasky.stlac(); else this.hlasky.pusti(); }
  vysiela(s) { if (this.pult) this.pult.vysiela(s); this.tab.hidden = !s || this.naPulte; this.tab.classList.toggle('ja', !!(s && s.ja)); this.tab.textContent = s ? (s.ja ? '● VYSIELAŠ' : '🔊 ' + s.t) : ''; this.el.dataset.tx = s ? (s.ja ? 'ja' : 'on') : ''; const b = this.el.querySelector('.hov'); b.textContent = s && s.ja ? '● Vysielaš' : s ? 'Hovorí ' + s.t : 'Podrž a hovor'; b.classList.toggle('ja', !!(s && s.ja)); if (s && !s.ja && this.ide) { this.rad = []; try { window.speechSynthesis.cancel(); } catch (e) { /* nič */ } } this.snd.hovori = s && !s.ja ? 1 : 0; }
  get otvorena() { return !this.el.hidden && !this.el.classList.contains('sama'); }
  stav() { const x = this.ctx(); return this.h ? stav(this.h) : { bezi: true, vlak: x.vlak, stanica: x.stanica, kto: '', v: 0, stoji: true, now: Date.now() }; }

  // ---------------------------------------------------------------- okno
  toggle() { clearTimeout(this.skry); const bola = this.otvorena; this.el.classList.remove('sama', 'nizka'); this.el.hidden = bola; if (bola) this.inp.blur(); else { if (this.h && this.h.odomkni) this.h.odomkni(); this.podpis = ''; this.tik(); this.dole(); } }
  prepni(k) { this.karta = k; this.el.dataset.kar = k; this.nas.hidden = true; for (const b of this.el.querySelectorAll('[data-kar]')) b.setAttribute('aria-selected', String(b.dataset.kar === k)); this.podpis = ''; if (this.h) this.kresli(); }
  dole() { this.log.scrollTop = 1e6; }
  line(who, t) { const p = el('p', who, t); this.log.append(p); while (this.log.querySelectorAll('p').length > RIADKOV) this.log.querySelector('p').remove(); this.dole(); return p; }
  ukaz(nizka) { if (this.el.hidden) this.el.classList.add('sama'); this.el.classList.toggle('nizka', !!nizka && this.el.classList.contains('sama')); this.el.hidden = false; }
  schovaj() { clearTimeout(this.skry); this.skry = setTimeout(() => { if (this.el.classList.contains('sama') && !this.log.querySelector('.ok,.nie')) this.el.hidden = true; }, POSL); }
  klik(ev) {
    const b = ev.target.closest('button'); if (!b || !this.el.contains(b)) return; const d = b.dataset; if (d.r || d.kar || d.p || d.ry || d.komu) b.blur(); // medzerník a šípky ostanú vlaku
    if (d.r === 'x') this.toggle(); else if (d.r === 'nast') this.nastav(); else if (d.kar) this.prepni(d.kar); else if (d.p) this.povedz(d.p); else if (d.ry) this.posli({ rychla: d.ry }); else if (d.komu) { this.komu = +d.komu; this.podpis = ''; this.kresli(); }
  }
  /** pri otvorenej vysielačke číslice 3 až 9 vyberú príkaz, Enter píše správu; 1 a 2 idú cez volba() */
  klaves(e) {
    if (!this.otvorena || e.repeat || e.ctrlKey || e.metaKey || e.altKey || (this.h && !this.h.jazdi()) || (e.target.closest && e.target.closest('input,textarea,select,button,[contenteditable=true]'))) return;
    const n = /^(?:Digit|Numpad)([3-9])$/.exec(e.code); if (n) { if (this.polozka(+n[1] - 1)) e.preventDefault(); } else if (/Enter$/.test(e.code) && this.karta === 'vlaky' && !this.inp.disabled) { e.preventDefault(); this.inp.focus(); }
  }
  polozka(i) { const b = (this.karta === 'vyp' ? this.tl : this.el.querySelector('.ry')).querySelectorAll('button')[i]; if (!b || b.disabled) return false; b.click(); return true; }
  /** kláves 1 alebo 2: odpoveď na otázku, inak prvý alebo druhý príkaz v otvorenej vysielačke */
  volba(i) { if (this.el.hidden) return false; const ok = [...this.log.querySelectorAll('.ok')].pop(); if (ok) { const n = ok.nextElementSibling, b = i ? n && n.classList.contains('nie') && n : ok; if (b) { b.click(); return true; } } return this.otvorena && this.polozka(i); }
  /** dvakrát za sekundu: ponuka podľa stavu, hlásenia staníc, dozor nad cúvaním */
  tik() {
    if (!this.h) return; const O = this.h.online(); if (O && O.map && !this.pult) this.pult = new RadioPult(O, this); if (this.pult) this.pult.tik(); const jazdi = this.h.jazdi(); if (!jazdi) { if (this.hlasky && !this.naPulte) this.hlasky.pusti(); this.cuv = null; if (!this.h.S.run) this.trat.reset(); return; } const c = (this.c = this.stav()); this.dozorCuv(c); if (this.otvorena) this.kresli(c);
    if (this.busy || this.ide || this.rad.length || this.log.querySelector('.ok') || !this.h.store.get('radioStanice', 1) || c.zivy) return; const r = this.trat.krok({ ...c, klud: c.klud && !this.cuv }); if (r) this.prijmi(r.kto, r.t, null, null, undefined, 1);
  }
  kresli(c = this.stav()) {
    const [a, b] = this.el.querySelectorAll('.disp span,.disp em'); a.textContent = c.vlak; b.textContent = c.kto ? 'výpravca ' + c.kto : c.stanica || ''; const O = this.okolie(), kar = this.el.querySelector('[data-kar=vlaky]'); kar.textContent = O.length ? `Vlaky (${O.length})` : 'Vlaky';
    if (this.karta === 'vyp') { const P = ponuka(c), s = 'v' + P.map((p) => p.id).join() + (this.busy ? 1 : 0); if (s === this.podpis) return; this.podpis = s; this.tl.textContent = ''; P.forEach((p, i) => { const q = el('button', '', p.n); q.dataset.p = p.id; q.disabled = !!this.busy; if (i < 9) q.prepend(el('kbd', '', String(i + 1))); this.tl.append(q); }); return; }
    this.el.querySelector('.hov').hidden = !(this.hlasky && (this.hlasky.hotovy || this.hlasky.zac)); if (this.komu && !O.some((q) => q.id === this.komu)) this.komu = 0; const s = 't' + this.komu + '|' + O.map((q) => q.id + ':' + Math.round((q.d || 0) / 500)).join() + this.chat.zakaz + this.chat.vyp; if (s === this.podpis) return; this.podpis = s; const K = this.vl.querySelector('.komu'); K.textContent = '';
    for (const q of [{ id: 0, n: 'Všetky v okolí' }, ...O.slice(0, 12).map((x) => ({ id: x.id, n: `${x.vlak} · ${x.meno}`, d: x.d }))]) { const x = el('button', '', q.n); x.dataset.komu = String(q.id); x.setAttribute('aria-pressed', String(q.id === this.komu)); if (q.d !== undefined) x.append(el('i', '', this.h.dist(q.d))); K.append(x); }
    const zle = !this.h.cfg ? 'Písať môžu len prihlásení hráči.' : this.chat.zakaz || (!O.length ? 'Do 15 km teraz nejazdí žiadny hráč a nikto neriadi premávku.' : ''); this.pozn.textContent = zle; for (const x of this.vl.querySelectorAll('.ry button,form *')) x.disabled = !!zle;
  }
  nastav() {
    const N = this.nas, ot = N.hidden; this.el.querySelector('[data-r=nast]').setAttribute('aria-expanded', String(ot)); N.hidden = !ot; if (!ot || !this.h) return; N.textContent = ''; const st = this.h.store, box = (n, on, f) => { const l = el('label'), i = el('input'); i.type = 'checkbox'; i.checked = !!on; i.onchange = () => { f(i.checked); i.blur(); }; l.append(i, n); N.append(l); };
    box('Hlásenia staníc a dispečera', st.get('radioStanice', 1), (v) => st.set('radioStanice', v ? 1 : 0)); box('Čítať správy vlakov nahlas', st.get('radioCitaj', 1), (v) => st.set('radioCitaj', v ? 1 : 0)); if (!this.h.cfg) return; if (this.hlasky) box('Hlas medzi vlakmi', st.get('radioHlas', 1), (v) => { st.set('radioHlas', v ? 1 : 0); if (!v) this.hlasky.pusti(); this.hlasky.prihlas(); });
    box('Prijímať správy od hráčov', !this.chat.vyp, (v) => this.chat.volaj({ akcia: 'vypni', on: v ? 0 : 1 }).catch((e) => this.h.toast(e.message, 'bad'))); for (const q of this.chat.stlmeni) { const r = el('div', 'stl', q.meno), b = el('button', '', 'Zrušiť stlmenie'); b.onclick = () => this.chat.stlm(q.id, 0).then(() => r.remove(), (e) => this.h.toast(e.message, 'bad')); r.append(b); N.append(r); }
  }

  // ---------------------------------------------------------------- rozhovor s výpravcom
  /** T = nápisy tlačidiel a odpovede; nizka = bežné hlásenie, na telefóne ustúpi dôležitejším */
  prijmi(kto, t, odp, nie, T = nie ? ['Prijať misiu', 'Odmietnuť', 'Misiu prijímam.', 'Misiu neberiem.'] : ['Rozumiem', '', 'Rozumiem.', ''], nizka = 0) {
    if (this.meno) kto = this.meno(kto); let zrus = () => {}; this.ukaz(nizka); this.line('on', kto + ': ' + t);
    if (odp) {
      const b = el('button', 'ok', T[0]), z = nie ? el('button', 'nie', T[1]) : null, prec = () => { b.remove(); if (z) z.remove(); this.schovaj(); };
      b.onclick = () => { prec(); this.line('ja', T[2]); this.hovor(T[2], { ja: 1 }); odp(); }; if (z) z.onclick = () => { prec(); this.line('ja', T[3]); this.hovor(T[3], { ja: 1 }); nie(); }; zrus = prec; this.log.append(b); if (z) this.log.append(z); this.dole();
    } if (!this.hovor(t, { kto, vyzva: 1 })) this.rz.vyzva(); if (odp) clearTimeout(this.skry); else this.schovaj(); return zrus;
  }
  /** rušňovodič niečo povie, potom sa zavolá po() */
  ja(t, po) { let hot = 0; const p = () => { if (hot) return; hot = 1; if (po) setTimeout(po, 450); }; this.line('ja', t); if (this.hovor(t, { ja: 1, po: p })) setTimeout(p, 14000); else { this.kratko(1); setTimeout(p, 1300); } }
  /** príkaz z ponuky: otázka, odpoveď podľa skutočného stavu, zopakovanie rozkazu a úkon v hre */
  povedz(id) {
    const c0 = this.stav(), p = ponuka(c0).find((q) => q.id === id); if (!p || this.busy) return; this.busy = true; this.podpis = ''; if (this.h) this.kresli(c0); const t = p.text(c0), hotovo = () => { this.busy = false; this.podpis = ''; if (this.h && this.otvorena) this.kresli(); };
    const zive = this.online && this.online(t); this.ja(t, () => {
      const c = this.stav(); if (zive) { if (id === 'porucha' && c.zan && c.zan.stav === 'ide' && c.stoji) this.rob('servis'); else if (id === 'kamene' && c.kam && c.kam.moze) this.rob('kamene'); else if (/^(zver|prekazka)$/.test(id)) this.rob(id); if (id !== 'rusen') return hotovo(); } // odpovie živý výpravca
      if (id === 'cuvanie') c.za = zaVlakom(this.h); const plati = p.kedy(c), o = plati || /^(zver|prekazka|meskanie)$/.test(id) ? p.odp(plati ? c : { ...c, stanica: c0.stanica, cp: c.cp || c0.cp }) : { t: `${V(c).charAt(0).toUpperCase() + V(c).slice(1)}, medzitým sa to zmenilo. Riaďte sa návestidlom.` }, kto = c.kto || (id === 'vchod' && c.dalsia ? 'Výpravca ' + c.dalsia.meno : vyp(c).replace(/^v/, 'V'));
      if (o.pytaj) { this.prijmi(kto, o.t, () => this.rob(o.robi, o), () => {}, o.pytaj); return hotovo(); }
      this.ukaz(); this.line('on', kto + ': ' + o.t); this.schovaj(); let hot = 0; const po = () => { if (hot) return; hot = 1; if (o.opak) this.ja(o.opak, hotovo); else hotovo(); if (o.robi) this.rob(o.robi, o); }; if (this.hovor(o.t, { kto, po: () => setTimeout(po, 350) })) setTimeout(po, 16000); else { this.kratko(0); setTimeout(po, 1500); }
    });
  }
  rob(co, o = {}) {
    const h = this.h, on = h && h.online(); if (!h) return; if (co === 'servis') h.zaned.zavolaj(); else if (co === 'kamene') h.kam.zavolaj(); else if (co === 'odtah') h.zaned.odtiahni(); else if (co === 'posun') h.posunU.start(); else if (co === 'cuvanie') this.cuv = { m: o.m, x: 0, t: performance.now() };
    else if (co === 'skor') { const cp = on && on.cp, b = cp && cp.body[cp.i - 1]; if (b && !b.povol && !cp.gvd && !cp.ludia) { b.od0 = b.od0 || b.od; b.od = Math.min(b.od, Date.now()); on.cpPanel(); } }
    else if ((co === 'zver' || co === 'prekazka') && h.cfg && this.chat.okolie().length) this.chat.posli(0, { rychla: co }).catch(() => {});
  }
  /** povolené cúvanie: po prejdení dĺžky výpravca vlak zastaví */
  dozorCuv(c) { const k = this.cuv, S = this.h.S, t = performance.now(); if (!k) return; const dt = Math.min(2, (t - k.t) / 1000); k.t = t; if (S.v < 0) k.x -= S.v * dt; else if (S.v > 0.8) { this.cuv = null; return; } if (k.x > k.m + 15) { this.cuv = null; if (S.ev) S.ev.stoj = 2; this.prijmi(c.kto || 'Výpravca ' + c.stanica, `Vlak ${c.vlak}, prešli ste povolených ${k.m} m. Okamžite zastavte cúvanie.`); } }

  // ---------------------------------------------------------------- správy medzi vlakmi
  /** komu sa dá písať: kto riadi premávku a vlaky do 15 km */
  okolie() { return this.chat && this.h.cfg ? [...this.chat.vypravcovia().map((q) => ({ id: q.id, vlak: 'Výpravca', meno: q.meno })), ...this.chat.okolie()] : []; }
  /** príkaz (vysp), upozornenie (vysu) alebo správa (vysd) od živého výpravcu; príkaz rušňovodič potvrdí */
  odVypravcu(m) {
    if (m.typ === 'vysd' && (this.chat.vyp || this.chat.stlmeni.some((q) => q.id === m.od))) return; if (m.typ === 'vysd') return this.cudzia(m); const kto = 'Výpravca ' + m.meno; if (m.typ === 'vysu') return this.prijmi(kto, m.text);
    const daj = (a) => this.chat.potvrd(m.ciel, a).catch((e) => this.h.toast(this.h.esc(e.message), 'bad')); if (m.typ === 'vyst') return this.novaTrasa(m, kto, daj); this.prijmi(kto, `Vlak ${this.stav().vlak}: ${m.text}`, () => daj(1), () => daj(0), ['Rozumiem', 'Nemôžem splniť', 'Rozumiem. ' + m.text, 'Príkaz teraz nemôžem splniť.']);
  }
  async posli(o) {
    if (!this.chat || !this.h.cfg || this.posiela) return; if (o.text !== undefined && !o.text.trim()) return this.inp.focus(); const komu = this.komu, q = komu ? this.okolie().find((x) => x.id === komu) : null; this.posiela = 1;
    try { const r = await this.chat.posli(komu, o); if (o.text !== undefined) { this.inp.value = ''; this.inp.blur(); } this.line('ja', `${q ? 'Pre ' + q.vlak : 'Všetkým'}: ${r.text}`); this.rz.sprava(); if (!r.pocet) this.pozn.textContent = 'Správu teraz nikto nepočul.'; } catch (e) { this.h.toast(this.h.esc(e.message), 'bad'); } this.posiela = 0;
  }
  /** trasa od výpravcu cez jednu alebo viac staníc; platí, až keď ju rušňovodič prijme */
  novaTrasa(m, kto, daj) {
    const o = this.h.online(), P = m.text.split(',').map(Number).filter((s) => o.st[s]), cp = this.h.S.online && o.cp, c = cp && cp.zav ? null : cestaCez(o, P); if (!c) { daj(0); return this.prijmi(kto, cp && cp.zav ? 'Mal som pre vás novú trasu, ale idete preteky. Pokračujte.' : `Trasa do stanice ${o.meno(P[P.length - 1])}, ale týmto smerom k nej koľaj nevedie.`); }
    const cez = P.slice(0, -1).map((s) => o.meno(s)), ciel = P[P.length - 1]; this.prijmi(kto, `Vlak ${this.stav().vlak}, nová trasa do stanice ${o.meno(ciel)}${cez.length ? ' cez ' + cez.join(', ') : ''}, ${Math.max(1, Math.round(c[c.length - 1].d / 1000))} km.`, () => { const n = cestaCez(o, P); if (!n) { daj(0); return this.h.toast('Do tejto stanice sa odtiaľto už nedostaneš.', 'bad'); } daj(1); if (this.h.S.online) o.sprava({ ...m, typ: 'trasa', ciel, text: '', ticho: 1, cesta: n }); else o.h.trasa(n.map((q) => q.k >> 1).slice(o.uzolVpredu().d === 0 ? 1 : 0)); }, () => daj(0), ['Prijať trasu', 'Odmietnuť', `Rozumiem, idem do stanice ${o.meno(ciel)}.`, 'Trasu teraz neberiem.']);
  }
  /** správa od iného hráča: m = { od, meno, typ, text, ciel = číslo správy } */
  cudzia(m) {
    if (this.pult && this.h.online().rezim === 'dispecer') return this.pult.prisla(m); if (/^vys[put]$/.test(m.typ) || (m.typ === 'vysd' && !m.x)) return this.odVypravcu(m.typ === 'vysd' ? { ...m, x: 1 } : m); if (m.typ === 'vyso') return; if (this.chat && (this.chat.vyp || this.chat.stlmeni.some((q) => q.id === m.od))) return; this.ukaz(); this.rz.sprava(); const v = m.typ === 'vysd' ? 'Výpravca' : this.chat && this.chat.vlak(m.od), p = this.line('cu', ''), b = el('button', 'viac', '⋯'); p.append(el('b', '', (v ? v + ' · ' : '') + m.meno + (m.typ === 'vysm' ? ' pre teba' : '')), ' ' + m.text, b); b.setAttribute('aria-label', 'Možnosti správy');
    b.onclick = () => {
      const s = p.querySelector('.moz'); if (s) return s.remove(); const M = el('span', 'moz'), daj = (n, f) => { const x = el('button', '', n); x.onclick = f; M.append(x); }, chyba = (e) => this.h.toast(this.h.esc(e.message), 'bad'); if (this.el.classList.contains('sama')) this.toggle();
      daj('Odpovedať', () => { M.remove(); this.komu = m.od; this.prepni('vlaky'); if (!this.inp.disabled) this.inp.focus(); }); daj('Stlmiť hráča', () => this.chat.stlm(m.od, 1).then(() => { M.remove(); this.h.toast(`Hráča <b>${this.h.esc(m.meno)}</b> už nebudeš počuť. Zrušíš to v nastavení vysielačky.`); }, chyba)); daj('Nahlásiť', () => this.chat.nahlas(m.ciel).then(() => { M.remove(); this.h.toast('Správa je nahlásená správcovi. Ďakujeme.', 'ok'); }, chyba)); p.append(M); this.dole();
    };
    if (!this.h || this.h.store.get('radioCitaj', 1)) this.hovor(m.text, { kto: 'hráč ' + m.od }); this.schovaj();
  }

  // ---------------------------------------------------------------- zvuk a hlas
  /** keď sa text nečíta nahlas, ostane aspoň cvaknutie a krátky šum */
  kratko(ja) { const d = this.rz.zacni({ ja }); if (d) setTimeout(() => { if (!this.ide) this.rz.koniec(); }, 450); }
  hlas() { const q = window.speechSynthesis; if (!q) return null; const v = q.getVoices(); return v.find((x) => /^sk/i.test(x.lang)) || v.find((x) => /^cs/i.test(x.lang)) || null; }
  /** stíchne všetko so značkou zn: práve čítaná veta aj čakajúce v poradí; ostatné hlásenia zostanú */
  ticho(zn) { this.rad = this.rad.filter((q) => q.o.zn !== zn); if (!this.ide || this.ide.zn !== zn) return; try { window.speechSynthesis.cancel(); } catch (e) { /* nič */ } if (this.ide.stop) this.ide.stop(); this.ide.kon(); }
  /** hlásenie patrí k veci so značkou zn, neskôr sa dá stíšiť cez ticho(zn) */
  so(zn, f) { const p = this.zn; this.zn = zn; try { return f(); } finally { this.zn = p; } }
  /** prečíta text; o = { ja: hovorí rušňovodič, kto, po: zavolá sa po dohovorení }. Vráti false, keď sa nehovorí. */
  hovor(t, o = {}) {
    if (this.snd.repro === 0 || this.snd.vol < 0.03 || this.snd.sk.hlas < 0.03) return false; const surne = /okamžite|bez povolenia|^pozor/i.test(t);
    if (surne) { this.rad = []; if (this.ide) { try { window.speechSynthesis.cancel(); } catch (e) { /* nič */ } this.ide.kon(); } } if (this.rad.length > 2) this.rad.shift(); if (this.zn) o.zn = this.zn; this.rad.push({ t, o }); this.dalsi(); return true;
  }
  dalsi() {
    if (this.ide || !this.rad.length) return; if (this.snd.nacit) { clearTimeout(this.tN); this.tN = setTimeout(() => this.dalsi(), 400); return; } /* počas načítania sa nehovorí, hlásenie počká */ const { t, o } = this.rad.shift(), g = this.hlas(), ide = this.ide = { zn: o.zn }; let bol = 0; this.el.dataset.tx = o.ja ? 'ja' : 'on'; ide.kon = () => { if (bol) return; bol = 1; clearTimeout(ide.t); if (this.ide === ide) { this.ide = null; this.snd.hovori = 0; } this.rz.koniec(); this.el.dataset.tx = ''; if (o.po) o.po(); setTimeout(() => this.dalsi(), 350); }; ide.t = setTimeout(ide.kon, 5000 + t.length * 110); const zac = (f) => setTimeout(() => { if (!bol) setTimeout(() => { if (!bol) f(); }, this.rz.zacni({ ja: o.ja }) * 1000); }, o.vyzva ? this.rz.vyzva() * 1000 + 60 : 0);
    if (!g) { const k = o.ja ? null : nahrada(t); return void zac(() => { if (!k || !this.nahravka) setTimeout(ide.kon, 1000); else ide.stop = this.stopNahravky, this.nahravka(k).then(ide.kon, ide.kon); }); } // bez slovenského hlasu v prehliadači zaznie nahrávka
    try { const u = new SpeechSynthesisUtterance(citaj(t)); u.voice = g; u.lang = g.lang; const h = o.ja ? 0 : [...(o.kto || '')].reduce((a, z) => (a * 31 + z.charCodeAt(0)) % 997, 7); u.rate = o.ja ? 1.12 : 1.02 + (h % 5) * 0.02; u.pitch = o.ja ? 1.15 : 0.72 + (h % 7) * 0.05; u.volume = Math.min(1, this.snd.vol * 1.2 * this.snd.sk.hlas); u.onend = u.onerror = ide.kon; ide.u = u; zac(() => { this.snd.hovori = 1; window.speechSynthesis.speak(u); }); } catch (e) { ide.kon(); }
  }
}
