// Karta rušňovodiča: počítanie času, kilometrov a cheatov a okno so všetkými údajmi hráča.
import { znamka } from './hodnotenie.js';
import { DRUHY, ODZNAKY, suma } from './misie.js';

const c = (n) => Math.round(n || 0).toLocaleString('sk'), km = (m) => (m / 1000).toLocaleString('sk', { maximumFractionDigits: m < 1e5 ? 1 : 0 }) + ' km', cas = (s) => { const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return h ? `${c(h)} h ${m} min` : `${m} min`; };
const den = (t) => new Date(t).toLocaleDateString('sk-SK', { day: 'numeric', month: 'numeric', year: 'numeric' }), STAV = { hotova: 'splnená', zrusena: 'zrušená', havaria: 'havária' };
const HODNOST = [[1, 'Nováčik'], [2, 'Učeň rušňovodiča'], [4, 'Pomocník rušňovodiča'], [7, 'Rušňovodič'], [12, 'Skúsený rušňovodič'], [18, 'Rušňovodič inštruktor'], [25, 'Majster koľají']];
export const hodnost = (u) => HODNOST.filter((q) => u >= q[0]).pop()[1];

export class Karta {
  /** h = { hrac, S, posli(url, telo), esc, toast, stanica(i), rusen(), menoRusna(id), stav(), login } */
  constructor(app, h) {
    this.h = h; this.nula(); this.d0 = null; const E = (this.el = document.createElement('div')); E.className = 'mt-menu mt-karta'; E.hidden = true; E.setAttribute('role', 'dialog'); E.setAttribute('aria-label', 'Karta rušňovodiča'); E.innerHTML = '<div class="mt-card"></div>'; app.append(E); this.K = E.firstChild;
    E.addEventListener('click', (e) => { if (e.target === E || e.target.closest('[data-x]')) this.zavri(); const t = e.target.closest('[data-tab]'); if (t) { if (t.dataset.tab === 'reb') this.rebricek(); else { this.reb = 0; this.kresli(); } } const q = e.target.closest('[data-kedy]'); if (q) { this.kedy = q.dataset.kedy; this.kresliReb(); } const v = e.target.closest('[data-viac]'); if (v) { this.vsetko = 1; this.kresli(); } }); E.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') this.zavri(); });
    if (h.hrac) { setInterval(() => this.odosli(), 60000); addEventListener('pagehide', () => this.odosli()); }
  }
  nula() { this.s = { sek: 0, m: 0, max: 0, cheatmax: 0, jazdy: 0, cheat: 0 }; }
  /** každý krok hry počas jazdy */
  krok(dt, turbo) { const { S } = this.h, s = this.s, d = this.d0 === null ? 0 : S.dist - this.d0; this.d0 = S.dist; if (this.turbo !== turbo || this.rus !== this.h.rusen()) { if (s.sek > 1) this.odosli(); this.turbo = turbo; this.rus = this.h.rusen(); } s.sek += dt; if (d > 0 && d < 60 + 200 * dt) s.m += d; const v = Math.abs(S.v) * 3.6; if (turbo) s.cheatmax = Math.max(s.cheatmax, v); else s.max = Math.max(s.max, Math.min(270, v)); }
  stoj() { this.d0 = null; }
  jazda() { this.s.jazdy++; this.d0 = null; }
  cheat() { this.s.cheat++; this.odosli(); }
  telo() { const s = this.s; if (!s.jazdy && !s.cheat && s.sek < 3) return null; this.nula(); return { ...s, sek: +s.sek.toFixed(1), m: Math.round(s.m), turbo: this.turbo ? 1 : 0, rus: this.rus || this.h.rusen() }; }
  vrat(t) { for (const k of ['sek', 'm', 'jazdy', 'cheat']) this.s[k] += t[k]; for (const k of ['max', 'cheatmax']) this.s[k] = Math.max(this.s[k], t[k]); }
  async odosli() { if (!this.h.hrac) return; const t = this.telo(); if (t) try { await this.h.posli(this.h.hrac.kartaUrl, { stat: t }); } catch (e) { this.vrat(t); } }
  async otvor() {
    this.el.hidden = false; this.vsetko = 0; this.reb = 0; if (!this.h.hrac) { this.K.innerHTML = `<h2>Karta rušňovodiča</h2><p>Kartu má každý prihlásený rušňovodič. Hodiny, kilometre, peniaze aj XP sa ukladajú k účtu.</p><div class="go"><a class="main" href="${this.h.esc(this.h.login)}">Prihlásiť sa</a><button data-x>Zavrieť</button></div>`; return; }
    this.K.innerHTML = '<h2>Karta rušňovodiča</h2><p>Načítavam…</p><div class="go"><button data-x>Zavrieť</button></div>'; const t = this.telo(); try { this.d = await this.h.posli(this.h.hrac.kartaUrl, { karta: 1, ...(t ? { stat: t } : {}) }); this.kresli(); } catch (e) { if (t) this.vrat(t); this.K.innerHTML = `<h2>Karta rušňovodiča</h2><p>Kartu sa nepodarilo načítať: ${this.h.esc(e.message)}</p><div class="go"><button data-x>Zavrieť</button></div>`; }
  }
  zal(k) { return `<div class="kt" role="tablist"><button type="button" role="tab" data-tab="ja" aria-selected="${k === 'ja'}">Moja karta</button><button type="button" role="tab" data-tab="reb" aria-selected="${k === 'reb'}">Rebríček</button></div>`; }
  async rebricek() { this.reb = 1; if (this.R && Date.now() - this.Rt < 60000) return this.kresliReb(); this.K.innerHTML = this.zal('reb') + '<h2>Rebríček</h2><p>Načítavam…</p><div class="go"><button data-x>Zavrieť</button></div>'; try { this.R = await this.h.posli(this.h.hrac.kartaUrl, { rebricek: 1 }); this.Rt = Date.now(); if (this.reb) this.kresliReb(); } catch (e) { this.K.innerHTML = this.zal('reb') + `<h2>Rebríček</h2><p>Rebríček sa nepodarilo načítať: ${this.h.esc(e.message)}</p><div class="go"><button data-x>Zavrieť</button></div>`; } }
  kresliReb() {
    const e = this.h.esc, k = this.kedy || 'tyzden', L = this.R[k]; this.K.innerHTML = `${this.zal('reb')}<h2>Rebríček rušňovodičov</h2><div class="kt mal"><button type="button" data-kedy="tyzden" aria-pressed="${k === 'tyzden'}">Tento týždeň</button><button type="button" data-kedy="celkom" aria-pressed="${k === 'celkom'}">Celkovo</button></div>
      ${L.length ? `<table class="reb"><thead><tr><th>#</th><th>Rušňovodič</th><th>XP</th><th>km</th><th>Misie</th><th>Známka</th></tr></thead><tbody>${L.map((q) => `<tr class="${q.ja ? 'ja' : ''}"><td>${q.por}.</td><td>${e(q.meno)}</td><td>${c(q.xp)}</td><td>${c(q.km)}</td><td>${c(q.misie)}</td><td>${q.zn ? `<b class="zn z${znamka(q.zn)}">${znamka(q.zn)}</b>` : '–'}</td></tr>`).join('')}</tbody></table>` : `<p>${k === 'tyzden' ? 'Tento týždeň ešte nikto nesplnil misiu. Prvá jazda ťa dostane na čelo.' : 'Zatiaľ nikto nemá XP.'}</p>`}
      <p><small>${k === 'tyzden' ? 'Počítajú sa misie splnené od pondelka.' : 'Počítajú sa všetky XP. Známka je priemer hodnotených misií.'}</small></p><div class="go"><button class="main" data-x>Zavrieť</button></div>`; this.K.scrollTop = 0;
  }
  zavri() { if (this.el.hidden) return; this.el.hidden = true; if (this.h.zavrete) this.h.zavrete(); }
  kresli() {
    const e = this.h.esc, d = this.d, p = d.profil, s = d.stat, M = d.misie, D = d.druhy, st = (i) => e(this.h.stanica(i)), r = (n, v, x) => `<div><dt>${n}</dt><dd>${v}${x ? `<small>${x}</small>` : ''}</dd></div>`, sek = (n, h) => `<h3>${n}</h3><dl>${h}</dl>`, hod = s.sek / 3600, R = Object.entries(s.rus).sort((x, y) => y[1] - x[1]), pct = Math.max(2, Math.min(100, (p.xp - p.od) / Math.max(1, p.do - p.od) * 100)), T = this.vsetko ? d.trasy : d.trasy.slice(0, 6), druhy = Object.keys(DRUHY).filter((k) => D[k]).map((k) => `${e(DRUHY[k].n)} ${c(D[k])}×`).join(', ');
    this.K.innerHTML = `${this.zal('ja')}<div class="kh"><img src="${e(d.foto)}" alt="" width="72" height="72"><div><h2>${e(d.meno)}</h2><b>${hodnost(p.uroven)}</b><small>${d.od ? 'jazdí od ' + den(d.od * 1000) : 'ešte nejazdil'}</small></div><span class="ur"><b>${p.uroven}</b>úroveň</span></div>
      <p class="ks">${e(this.h.stav())}</p>
      <div class="kx"><i><u style="width:${pct}%"></u></i><small>${c(p.xp)} XP, do ďalšej úrovne chýba ${c(p.do - p.xp)} XP</small></div>
      <div class="kv"><div><b>${suma(p.peniaze)}</b>na účte</div><div><b>${c(p.body)}</b>bodov</div><div><b>${c(p.xp)}</b>XP</div><div><b>${cas(s.sek)}</b>vo vlaku</div><div><b>${km(s.m)}</b>najazdené</div><div class="ch"><b>${c(s.cheat)}×</b>cheat 666</div></div>
      ${sek('Financie', r('Stav účtu', suma(p.peniaze)) + r('Zarobené v misiách', suma(M.zarobil)) + r('Pokuty za havárie', suma(p.zavinene * 300)))}
      ${sek('Jazda', r('Hodiny vo vlaku', cas(s.sek)) + r('Najazdené spolu', km(s.m)) + r('Z toho v misiách', c(p.km) + ' km') + r('Počet jázd', c(s.jazdy)) + r('Priemerná rýchlosť', hod > 0.02 ? c(s.m / 1000 / hod) + ' km/h' : 'zatiaľ málo jázd') + r('Najvyššia rýchlosť', c(s.max) + ' km/h', 'bez cheatu'))}
      ${sek('Misie', r('Splnené', c(p.misie)) + r('Priemerná známka', d.hod ? znamka(d.hod) : 'zatiaľ žiadna', d.hod ? d.hod + ' bodov zo 100' : '') + r('Príchody načas', c(d.nacas)) + r('Zrušené', c(M.zrusene)) + r('Prevezení cestujúci', c(D.ludia)) + r('Vedľajšie misie', c(D.bocna)) + r('Mimoriadne udalosti', c(D.udalost)) + (druhy ? `<div class="cel"><dt>Podľa druhu</dt><dd>${druhy}</dd></div>` : ''))}
      ${sek('Bezpečnosť', r('Havárie', c(p.havarie)) + r('Zavinené', c(p.zavinene)) + r('Zrážky s autom alebo človekom', c((D.zrazka || 0) + (D.zrazkavina || 0)), D.zrazkavina ? 'zavinené ' + c(D.zrazkavina) : '') + r('Cheat 666 zapnutý', c(s.cheat) + '×') + r('S cheatom najviac', c(s.cheatmax) + ' km/h', km(s.cheatm)))}
      ${d.preteky.length ? sek('Preteky', d.preteky.map((q) => r(e(q.nazov), `${Math.floor(q.naj / 3600)}:${String(Math.floor(q.naj / 60) % 60).padStart(2, '0')}:${String(q.naj % 60).padStart(2, '0')}`, 'najlepší čas, jázd ' + q.n)).join('')) : ''}
      ${R.length ? sek('Rušne', R.slice(0, 8).map(([k, m]) => r(e(this.h.menoRusna(k)), km(m))).join('')) : ''}
      <h3>Najazdené trasy</h3>${d.trasy.length ? `<ul>${T.map((q) => `<li class="${q.stav}"><b>${st(q.z)} › ${st(q.c)}</b><small>${den(q.t)} · ${e((DRUHY[q.druh] || { n: q.druh === 'preteky' ? 'Preteky' : q.druh === 'posun' ? 'Posun v stanici' : q.druh }).n)} · ${c(q.km)} km · ${STAV[q.stav] || ''}${q.stav === 'hotova' ? ` za ${cas(q.min * 60)}, ${suma(q.eur)}, ${c(q.xp)} XP${q.hod ? ', známka ' + znamka(q.hod) : ''}` : ''}</small></li>`).join('')}</ul>${d.trasy.length > T.length ? `<button data-viac>Ukázať ďalšie (${d.trasy.length - T.length})</button>` : ''}` : '<p>Zatiaľ žiadna. Prvú misiu si vyberieš v Jazde online.</p>'}
      ${d.caste.length > 1 ? sek('Najčastejšie trasy', d.caste.map((q) => `<div class="cel"><dt>${st(q.z)} › ${st(q.c)}</dt><dd>${c(q.n)}×, ${c(q.km)} km</dd></div>`).join('')) : ''}
      <h3>Odznaky ${p.odznaky.length} z ${Object.keys(ODZNAKY).length}</h3><div class="odz">${Object.entries(ODZNAKY).map(([k, n]) => `<em class="${p.odznaky.includes(k) ? '' : 'nie'}">${e(n)}</em>`).join('')}</div>
      <div class="go"><button class="main" data-x>Zavrieť</button></div>`; this.K.scrollTop = 0; const i = this.K.querySelector('img'); i.onerror = () => { i.style.visibility = 'hidden'; }; this.K.querySelector('.go [data-x]').focus({ preventScroll: true });
  }
}
