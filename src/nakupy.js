// História nákupov a kto čo vlastní, pohľady karty „Hráči“ v okne Môj biznis (src/bohati.js). Údaje dáva server (includes/nakupy.php).
import { suma } from './misie.js';

const CO = { kup: 'Kúpa', predaj: 'Predaj hre', obchod: 'Obchod', prevod: 'Prevod od správcu', odober: 'Odobraté správcom', vratit: 'Vrátené správcom' }, cislo = (n) => n.toLocaleString('sk'), dva = (n) => String(n).padStart(2, '0');
const kedy = (t, h = 1) => { if (!t) return 'Dátum sa nevie'; const d = new Date(t * 1000); return `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}${h ? ` <small>${d.getHours()}:${dva(d.getMinutes())}</small>` : ''}`; };
const PCT = new Set(['stanica', 'cbanka']), kolko = (k, ks) => (PCT.has(k) ? ` ${ks} %` : ks > 1 ? ` ${ks}×` : ''), bez = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export class Nakupy {
  /** h ako v biznis.js */
  constructor(h) { this.h = h; this.F = { q: '', hrac: '', druh: '' }; }
  /** p = hist alebo maj, B = miesto pod prepínačom karty */
  async otvor(B, p) {
    this.B = B; this.p = p; this.L = []; this.str = 1; this.M = null; this.H = ''; B.innerHTML = '<p>Načítavam…</p>'; const F = this.F, { esc } = this.h; await this.nacitaj(); if (this.B !== B || !B.isConnected || !this.R) return;
    const D = this.R.druhy, vyb = (k, n, O) => `<label>${n}<select name="${k}">${O.map(([v, t]) => `<option value="${esc(v)}"${F[k] === v ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
    B.innerHTML = `<section><h3>${p === 'hist' ? (this.R.tajne ? 'Tvoje nákupy' : 'História nákupov') : this.R.tajne ? 'Tvoj majetok' : 'Kto čo vlastní'}</h3><div class="nk-f"><label>Hľadať<input type="search" name="q" maxlength="60" autocomplete="off" placeholder="${this.R.tajne ? 'Majetok' : 'Majetok alebo hráč'}" value="${esc(F.q)}"></label>${p === 'hist' && !this.R.tajne ? vyb('hrac', 'Hráč', [['', 'Všetci hráči'], ['*ja', 'Len ja'], ...this.R.hraci.map((m) => [m, m])]) : ''}${vyb('druh', 'Druh majetku', [['', 'Všetok majetok'], ...Object.entries(D)])}</div><div class="nk-v"></div></section>${p === 'hist' ? '<p class="ps-p">Kúpy a predaje sa zapisujú samy. Pri majetku kúpenom skôr, ako ich hra začala zapisovať, je dátum z jeho karty. Kde ani tam nie je, hra ho nepozná.</p>' : ''}`; this.vypis();
  }
  /** p = 1 doplní ďalšiu stranu, inak sa zoznam vymení; staršia odpoveď novšiu neprepíše */
  async nacitaj(dalsie) {
    const c = this.cislo = (this.cislo || 0) + 1, B = this.B; try {
      const r = await this.h.posli(this.h.url('nakupy'), this.p === 'maj' ? { co: 'maj' } : { co: 'hist', ...this.F, str: dalsie ? this.str + 1 : 1 }); if (c !== this.cislo || this.B !== B) return; if (!r || !Array.isArray(this.p === 'maj' ? r.l : r.r)) throw new Error('Históriu sa nepodarilo načítať. Skús to o chvíľu znova.');
      this.R = r; if (this.p === 'maj') this.M = r.l; else { this.str = dalsie ? this.str + 1 : 1; this.L = dalsie ? [...this.L, ...r.r] : r.r; } this.vypis();
    } catch (e) { if (c === this.cislo && this.B === B) { const v = B.querySelector('.nk-v') || B; v.innerHTML = `<p class="zle">${this.h.esc(e.message)}</p><button type="button" data-a="nkznova">Skúsiť znova</button>`; } }
  }
  vypis() { const v = this.B.querySelector('.nk-v'); if (v) v.innerHTML = this.p === 'maj' ? this.majetok() : this.historia(); }
  historia() {
    const { esc } = this.h, L = this.L; if (!L.length) return `<p>${this.F.q || this.F.hrac || this.F.druh ? 'Nič také v histórii nie je. Skús iné slovo alebo filter.' : 'Zatiaľ nikto nič nekúpil.'}</p>`;
    const r = (q) => `<tr${q.ja ? ' class="ja"' : ''}><td>${kedy(q.t)}</td><td><b>${esc(q.m)}</b>${q.ja === 1 ? ' <small>(ty)</small>' : ''}</td><td><b>${esc(q.n)}</b>${kolko(q.k, q.ks)}</td><td>${CO[q.co] || 'Zmena'}${q.od ? `<small>od hráča ${esc(q.od)}${q.ja === 2 ? ' (ty)' : ''}</small>` : ''}</td><td>${q.eur ? suma(q.eur) : 'bez platby'}</td></tr>`;
    return `<table class="nk-t"><thead><tr><th scope="col">Kedy</th><th scope="col">Hráč</th><th scope="col">Majetok</th><th scope="col">Čo sa stalo</th><th scope="col">Suma</th></tr></thead><tbody>${L.map(r).join('')}</tbody></table><p role="status">Zobrazené ${cislo(L.length)} z ${cislo(this.R.n)}</p>${L.length < this.R.n ? '<button type="button" data-a="nkdalsie">Ukázať ďalšie</button>' : ''}`;
  }
  majetok() {
    const { esc } = this.h, D = this.R.druhy, q = bez(this.F.q.trim()), L = this.M.filter(([k, , n, V]) => (!this.F.druh || this.F.druh === k) && (!q || bez(n).includes(q) || V.some((v) => bez(v[0]).includes(q)))); if (!L.length) return `<p>${this.R.tajne ? 'Taký majetok nemáš.' : 'Taký majetok nikto nevlastní.'} Skús iné slovo alebo filter.</p>`;
    const riadok = ([k, id, n, V]) => `<li>${k === 'vozidlo' ? `<b>${esc(n)}</b>` : `<button type="button" data-a="bhmiesto" data-v="${k}|${esc(id)}"><b>${esc(n)}</b></button>`}<ul>${V.map(([m, ks, plat, cas, ja]) => `<li${ja ? ' class="ja"' : ''}><span>${esc(m)}${ja ? ' (ty)' : ''}${kolko(k, ks)}</span><small>${[plat ? suma(plat) : 'odmena', k === 'vozidlo' ? '' : cas > 1.5e9 ? 'od ' + kedy(cas, 0) : 'dátum sa nevie'].filter(Boolean).join(', ')}</small></li>`).join('')}</ul></li>`;
    return Object.entries(D).map(([d, n]) => { const O = L.filter((x) => x[0] === d); return O.length ? `<h4>${esc(n)}</h4><ul class="nk-m">${O.map(riadok).join('')}</ul>` : ''; }).join('');
  }
  async klik(a) { if (a === 'nkdalsie') { const n = this.L.length; await this.nacitaj(1); const t = this.B.querySelectorAll('.nk-t tbody tr')[n]; if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } } else if (a === 'nkznova') { if (this.B.querySelector('.nk-v')) await this.nacitaj(); else await this.otvor(this.B, this.p); } }
  vstup(e) {
    if (!(e.name in this.F)) return false; this.F[e.name] = e.value; if (this.p === 'maj') { this.vypis(); return true; }
    clearTimeout(this.cak); this.cak = setTimeout(() => { if (this.B.isConnected) this.nacitaj(); }, e.name === 'q' ? 350 : 0); return true;
  }
}
