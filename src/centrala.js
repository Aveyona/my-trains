// Karta „Centrálna banka“ v okne Môj biznis: podiely po 25 %, denná výplata a pre majiteľov prehľad všetkých transakcií v hre. O všetkom rozhoduje server (includes/centrala.php). Pôžičky sú v src/banka.js.
import { suma } from './misie.js';
import { majiteliaHtml } from './majitelia.js';

const cas = (t) => new Date(t).toLocaleString('sk', { day: 'numeric', month: 'numeric', hour: 'numeric', minute: '2-digit' });

export class Centrala {
  /** h ako v biznis.js */
  constructor(h) { this.h = h; this.ks = 1; this.F = { meno: '', druh: '', smer: '', od: '' }; this.L = []; this.dalej = 0; this.D = {}; this.oz = 0; this.istota = ''; }
  async otvor(B) {
    this.B = B; this.istota = ''; this.oz = 0; B.innerHTML = '<p>Načítavam centrálnu banku…</p>';
    try { const r = await this.h.posli(this.h.url('centrala'), { akcia: 'stav' }); if (!r || !r.v) throw new Error('Centrálnu banku sa nepodarilo načítať. Skús to o chvíľu znova.'); if (this.B !== B || !B.isConnected) return; this.r = r; this.kresli(); this.hladaj(); } catch (e) { if (this.B === B) B.innerHTML = `<p class="zle">${this.h.esc(e.message)}</p>`; }
  }
  kresli() {
    const r = this.r, { esc } = this.h; this.B.innerHTML = `<div class="fi bk cb"><section><h3>${esc(r.n)} v Bratislave</h3>${r.ja ? this.moja() : `<p>Najdrahší podnik v hre. Predáva sa po 25 %, spolu ju teda môžu vlastniť najviac štyria hráči. Majiteľ dostáva peniaze na účet každý deň sám, aj keď nehrá.</p>`}${majiteliaHtml(r.v, esc)}<p>${r.volne ? `Na predaj je ešte ${r.volne} %.` : 'Celá banka je predaná.'}</p></section>${this.obchod()}
      <section><h3>Ako banka zarába</h3><p>Za každých 25 % dostaneš ${suma(r.vyplata)} za deň${r.poplatok && r.strop ? ` a k tomu štvrtinu poplatkov z obchodov medzi hráčmi, najviac ${suma(r.strop)} za deň` : ''}. Výplata príde po polnoci za každý celý deň, deň kúpy sa ešte neráta.</p>${r.poplatok ? `<p>Z každého obchodu medzi hráčmi ide banke ${r.poplatok} %. Z poslaných eur sa neplatí nič. Platí to, aj keď banku nikto nevlastní.</p>` : ''}</section>
      <section><h3>Kto vidí transakcie</h3><p>Majitelia centrálnej banky vidia transakcie všetkých hráčov: herné meno, čas, sumu a za čo to bolo. E-maily ani správy nevidia. Podozrivú transakciu môžu označiť pre správcu, zastaviť ani vrátiť ju nemôžu.</p></section>${this.misie()}${r.ja ? this.prehlad() : ''}</div>`; if (r.ja) this.zoznam();
  }
  misie() {
    const r = this.r, { esc } = this.h; if (!r.misie || !r.misie.length) return ''; return `<section class="cb-m"><h3>Misie banky</h3><p>${r.ja ? 'Máš ich odomknuté. Spustíš ich v menu Hrať online, nákladný vlak.' : 'Odomkne ich už 25 % banky.'}</p><ul>${r.misie.map((m) => `<li><b>${esc(m.n)}</b><span>${esc(m.zac)} – ${esc(m.ciel)}</span><em>${suma(m.eur)}</em><p>${esc(m.t)}</p></li>`).join('')}</ul></section>`;
  }
  moja() { const r = this.r; return `<dl class="fi-s"><div><dt>Tvoj podiel</dt><dd>${r.ja} %</dd></div><div><dt>Výplata za deň</dt><dd class="dob">${suma(r.vyplata * r.ja / 25 + r.popl)}</dd></div><div><dt>Zatiaľ vyplatené</dt><dd>${suma(r.zar)}</dd></div></dl>${r.popl ? `<p>Z toho ${suma(r.popl)} sú poplatky z obchodov za včerajšok.</p>` : ''}`; }
  obchod() {
    const r = this.r, max = r.volne / 25, k = (this.ks = Math.max(1, Math.min(this.ks, Math.max(max, r.ja / 25)))), c = r.cena * k, ch = c - this.h.penaze(), v = r.vykup[k - 1]; if (!max && !r.ja) return '';
    return `<section><h3>${max && r.zap ? 'Kúpiť podiel' : 'Podiel'}</h3><div class="ps-c" role="group" aria-label="Veľkosť podielu"><button type="button" data-a="cbks" data-v="-1" aria-label="O 25 percent menej"${k <= 1 ? ' disabled' : ''}>−</button><output>${k * 25} %</output><button type="button" data-a="cbks" data-v="1" aria-label="O 25 percent viac"${k >= Math.max(max, r.ja / 25) ? ' disabled' : ''}>+</button><span>${suma(r.vyplata * k)} za deň</span></div>
      ${k <= max ? `<button type="button" class="main" data-a="cbkup"${ch > 0 || !r.zap ? ' disabled' : ''}>${this.istota === 'kup' ? 'Naozaj kúpiť' : 'Kúpiť'} ${k * 25} % za ${suma(c)}</button>${!r.zap ? '<p>Kupovanie banky je teraz vypnuté.</p>' : ch > 0 ? `<p class="zle">Chýba ti ${suma(ch)}.</p>` : ''}` : ''}${v !== undefined ? `<p><button type="button" data-a="cbpredaj">${this.istota === 'predaj' ? 'Naozaj predať' : 'Predať'} ${k * 25} % za ${suma(v)}</button></p>` : ''}<p>Pri predaji hre sa vráti ${r.vykupp} % ceny.</p></section>`;
  }
  // ---------------------------------------------------------------- transakcie
  prehlad() {
    const F = this.F, { esc } = this.h, v = (n, O) => `<select name="${n}">${O.map(([k, t]) => `<option value="${k}"${F[n] === k ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
    return `<section class="cb-t"><h3>Transakcie v hre</h3><div class="cb-f"><label>Hráč<input name="meno" type="search" maxlength="40" value="${esc(F.meno)}"></label><label>Druh${v('druh', [['', 'Všetky'], ...Object.entries(this.D)])}</label><label>Smer${v('smer', [['', 'Príjmy aj výdavky'], ['plus', 'Len príjmy'], ['minus', 'Len výdavky']])}</label><label>Suma aspoň (€)<input name="od" type="number" min="0" step="1000" inputmode="numeric" value="${esc(String(F.od))}"></label></div><div class="cb-l" aria-live="polite"></div></section>`;
  }
  zoznam() {
    const E = this.B.querySelector('.cb-l'), { esc } = this.h; if (!E) return; if (this.chyba) { E.innerHTML = `<p class="zle">${esc(this.chyba)}</p>`; return; } if (!this.L.length) { E.innerHTML = `<p>${this.nacitava ? 'Načítavam transakcie…' : 'Takú transakciu sme nenašli.'}</p>`; return; }
    E.innerHTML = `<ol>${this.L.map(([id, t, m, d, s, p, o]) => `<li><time>${cas(t)}</time><b>${esc(m)}</b><span>${esc(this.D[d] || 'Ostatné')}${p ? `<small>${esc(p)}</small>` : ''}</span><em class="${s > 0 ? 'dob' : ''}">${s > 0 ? '+' : '−'}${suma(Math.abs(s))}</em>${o ? '<i>Označená</i>' : `<button type="button" data-a="cboz" data-v="${id}" aria-expanded="${this.oz === id}">Označiť</button>`}${this.oz === id ? `<div class="cb-o"><label>Čo sa ti na nej nezdá<input name="dovod" maxlength="200"></label><button type="button" class="main" data-a="cbposli">Poslať správcovi</button></div>` : ''}</li>`).join('')}</ol>${this.dalej ? '<button type="button" data-a="cbdalej">Staršie transakcie</button>' : ''}`;
  }
  /** načíta prvú stranu, dalsia = pridá staršie; odpoveď na starý filter sa zahodí */
  async hladaj(dalsia) {
    if (!this.r.ja) return; const T = (this.pokus = {}), { D } = this; if (!dalsia) { this.L = []; this.dalej = 0; this.oz = 0; } this.nacitava = 1; this.chyba = ''; if (!dalsia) this.zoznam();
    try {
      const r = await this.h.posli(this.h.url('centrala'), { akcia: 'prehlad', ...this.F, od: Number(this.F.od) || 0, pred: dalsia ? this.dalej : 0 }); if (T !== this.pokus) return; this.L = this.L.concat(r.l); this.dalej = r.dalej; if (r.druhy) this.D = r.druhy;
      const s = this.B.querySelector('[name=druh]'); if (s && D !== this.D && s.options.length < 2) s.innerHTML = [['', 'Všetky'], ...Object.entries(this.D)].map(([k, t]) => `<option value="${k}">${this.h.esc(t)}</option>`).join('');
    } catch (e) { if (T !== this.pokus) return; if (dalsia) this.h.hlas(e.message, 1); else this.chyba = e.message; } this.nacitava = 0; this.zoznam();
  }
  vstup(e) { if (!(e.name in this.F)) return false; this.F[e.name] = e.value; clearTimeout(this.cak); this.cak = setTimeout(() => { if (this.B.isConnected) this.hladaj(); }, 350); return true; }
  klik(a, v) {
    const k = this.ks; if (a === 'cbks') { this.ks += +v; this.istota = ''; this.obnov(`[data-a=cbks][data-v="${v}"]`); }
    else if (a === 'cbkup' || a === 'cbpredaj') { const co = a.slice(2); if (this.istota !== co) { this.istota = co; this.obnov(`[data-a=${a}]`); } else this.posli({ akcia: co, ks: k, cena: co === 'kup' ? this.r.cena * k : this.r.vykup[k - 1] }, co === 'kup' ? `Máš ${k * 25} % centrálnej banky. Prvá výplata je za zajtrajší deň.` : `Podiel je predaný, na účet prišlo ${suma(this.r.vykup[k - 1])}.`); }
    else if (a === 'cbdalej') this.hladaj(1); else if (a === 'cboz') { this.oz = this.oz === +v ? 0 : +v; this.zoznam(); const e = this.B.querySelector('[name=dovod]'); if (e) e.focus(); }
    else if (a === 'cbposli') this.oznac(this.B.querySelector('[name=dovod]').value); else return false; return true;
  }
  /** prekreslí kartu a vráti kurzor na tlačidlo */
  obnov(s) { this.kresli(); const e = this.B.querySelector(s); if (e) e.focus(); }
  async oznac(text) { const id = this.oz; if (this.caka) return; this.caka = 1; try { await this.h.posli(this.h.url('centrala'), { akcia: 'oznac', id, text }); const q = this.L.find((x) => x[0] === id); if (q) q[6] = 1; this.oz = 0; this.zoznam(); this.h.hlas('Transakcia je označená, správca ju uvidí.'); } catch (e) { this.h.hlas(e.message, 1); } this.caka = 0; }
  async posli(b, ok) {
    if (this.caka) return; this.caka = 1; this.B.classList.add('caka'); this.istota = ''; let t = ok, z = 0;
    try { this.r = await this.h.posli(this.h.url('centrala'), b); this.h.prisla(this.r); } catch (e) { t = e.message; z = 1; try { this.r = await this.h.posli(this.h.url('centrala'), { akcia: 'stav' }); } catch { /* ostane starý stav */ } }
    this.kresli(); this.hladaj(); this.h.hlas(t, z); this.caka = 0; this.B.classList.remove('caka'); this.h.hore();
  }
}
