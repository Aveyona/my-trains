// Karta „Hráči“ v okne Môj biznis: rebríček podľa bohatstva alebo denného príjmu, po kliknutí na hráča čo vlastní. Ďalšie dva pohľady, história nákupov a kto čo vlastní, kreslí src/nakupy.js. Čísla počíta server (includes/bohati.php).
import { suma } from './misie.js';
import { Nakupy } from './nakupy.js';

const DRUHY = [['cbanka', 'Centrálna banka'], ['depo', 'Vlastné pozemky'], ['stanica', 'Podiely v staniciach'], ['priemysel', 'Priemyselné podniky'], ['sypka', 'Obilné silá'], ['farma', 'Farmy'], ['letisko', 'Letiská'], ['kupalisko', 'Kúpaliská'], ['rdepo', 'Rušňové depá'], ['urad', 'Dopravný úrad'], ['psych', 'Vyšetrovňa rušňovodičov'], ['stadion', 'Futbalové štadióny'], ['bana', 'Zlaté bane'], ['kupele', 'Kúpele'], ['vozidlo', 'Rušne a vozne']];
const POR = { b: ['Najbohatší', 'pb', 'Bohatstvo'], d: ['Najvyšší príjem', 'pd', 'Príjem za deň'] }, VSE = { ...Object.fromEntries(Object.entries(POR).map(([k, [n]]) => [k, n])), hist: 'História nákupov', maj: 'Kto čo vlastní' }, eur = (n) => (n < 0 ? '−' : '') + suma(Math.abs(n)), cislo = (n) => n.toLocaleString('sk');

export class Bohati {
  /** h ako v biznis.js */
  constructor(h) { this.h = h; this.p = 'b'; this.otv = 0; this.N = new Nakupy(h); }
  async otvor(B) {
    this.B = B; this.otv = 0; if (!POR[this.p]) { this.kresli(); return; } B.innerHTML = '<p>Načítavam hráčov…</p>'; const skus = async (i) => { try { const r = await this.h.posli(this.h.url('bohati'), {}); if (!r || !Array.isArray(r.l)) throw new Error('Rebríček sa nepodarilo načítať. Skús to o chvíľu znova.'); return r; } catch (e) { if (i > 2 || this.B !== B || !B.isConnected) throw e; await new Promise((r) => setTimeout(r, 1500 * 2 ** i)); return skus(i + 1); } };
    try { const r = await skus(0); this.R = r; if (this.B === B && B.isConnected) this.kresli(); } catch (e) { if (this.B === B) B.innerHTML = `<p class="zle">${this.h.esc(e.message)}</p>`; }
  }
  prep() { return `<div class="fi-o" role="group" aria-label="Čo ukázať">${Object.entries(VSE).map(([k, n]) => `<button type="button" data-a="bhpor" data-v="${k}" aria-pressed="${k === this.p}">${n}</button>`).join('')}</div>`; }
  kresli() {
    if (!POR[this.p]) { this.B.innerHTML = `<div class="fi bh">${this.prep()}<div class="nk"></div></div>`; this.N.otvor(this.B.querySelector('.nk'), this.p); return; }
    const R = this.R, { esc } = this.h, [, por] = POR[this.p], L = [...R.l].sort((a, b) => a[por] - b[por]), ja = L.find((q) => q.ja), V = L.filter((q) => q[por] <= R.naj || q.ja), cas = new Date(R.cas * 1000);
    this.B.innerHTML = `<div class="fi bh">${this.prep()}
      ${ja ? `<dl class="fi-s"><div><dt>Tvoje miesto</dt><dd>${cislo(ja[por])}. <small>z ${cislo(R.n)}</small></dd></div><div><dt>Tvoje bohatstvo</dt><dd>${eur(ja.b)}</dd></div><div><dt>Tvoj príjem za deň</dt><dd>${eur(ja.d)}</dd></div></dl>` : ''}
      <section><h3>${this.p === 'b' ? 'Najbohatší hráči' : 'Hráči s najvyšším príjmom'}</h3><ol class="bh-l"><li class="bh-h" aria-hidden="true"><span></span><span>Hráč</span><span${this.p === 'b' ? ' class="on"' : ''}>Bohatstvo</span><span${this.p === 'd' ? ' class="on"' : ''}>Príjem za deň</span></li>${V.map((q) => this.riadok(q, por, esc)).join('')}</ol></section>
      <p class="ps-p">Bohatstvo sú peniaze na účte a ceny, za ktoré hráč svoj majetok kúpil, bez dlhu v banke. Príjem za deň je priemer za posledných ${R.dni} dní z jázd aj podnikov, po odrátaní opráv a pokút. Spočítané o ${cas.getHours()}:${String(cas.getMinutes()).padStart(2, '0')}, obnovuje sa po piatich minútach.</p></div>`;
  }
  riadok(q, por, esc) {
    const on = this.otv === q.pb;
    return `<li class="${q.ja ? 'ja' : ''}${on ? ' otv' : ''}"><button type="button" data-a="bhkto" data-v="${q.pb}" aria-expanded="${on}"><i>${cislo(q[por])}.</i><b>${esc(q.m)}${q.ja ? ' <small>(ty)</small>' : ''}</b><span class="${this.p === 'b' ? 'on' : ''}"><span class="mt-sr">Bohatstvo </span>${eur(q.b)}</span><span class="${this.p === 'd' ? 'on' : ''}"><span class="mt-sr">Príjem za deň </span>+${eur(q.d)}<small aria-hidden="true"> za deň</small></span></button>${on ? this.hrac(q, esc) : ''}</li>`;
  }
  hrac(q, esc) {
    const biz = q.o.length ? q.o.filter((o) => o[0] !== 'vozidlo').reduce((a, o) => a + o[5], 0) : q.d || 0 /* cudzí majetok server neposiela, len denný príjem */, S = [['Na účte bez dlhov', eur(q.u)], ['Hodnota majetku', eur(q.h)], ['Podniky zarobia za deň', eur(biz)], ['Úroveň', q.ur], ['Jazdy', `${cislo(q.misie)}, ${cislo(q.km)} km`]];
    const pol = ([k, n, kde, ks, plat, den]) => { const t = `<b>${esc(n)}</b>${k === 'stanica' ? ` ${ks} %` : k === 'vozidlo' && ks > 1 ? ` ${ks}×` : ''}`; return `<li>${k === 'vozidlo' ? `<span>${t}</span>` : `<button type="button" data-a="bhmiesto" data-v="${k}|${esc(kde)}">${t}</button>`}<em>${plat ? suma(plat) : 'odmena'}</em>${k === 'vozidlo' ? '' : `<small>${den ? `+${suma(den)} za deň` : k === 'farma' && !ks ? 'v nákaze' : 'zatiaľ nič'}</small>`}</li>`; };
    return `<div class="bh-d"><dl>${S.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${q.o.length ? `<div class="bh-m">${DRUHY.map(([k, n]) => { const O = q.o.filter((o) => o[0] === k).sort((a, b) => b[4] - a[4]); return O.length ? `<div><h4>${n}</h4><ul>${O.map(pol).join('')}</ul></div>` : ''; }).join('')}</div>` : '<p>Zatiaľ nevlastní žiadny majetok.</p>'}</div>`;
  }
  klik(a, v) {
    if (a === 'nkdalsie' || a === 'nkznova') { this.N.klik(a); return true; } if (a === 'bhpor') { this.p = v; this.otv = 0; if (POR[v] && !this.R) { this.otvor(this.B); return true; } } else if (a === 'bhkto') this.otv = this.otv === +v ? 0 : +v; else if (a === 'bhmiesto') { const i = v.indexOf('|'); this.h.chod('ma', { k: v.slice(0, i), id: v.slice(i + 1) }); return true; } else return false;
    this.kresli(); const e = this.B.querySelector(`[data-a=${a}][data-v="${v}"]`); if (e) e.focus({ preventScroll: true }); return true;
  }
  vstup(e) { return !POR[this.p] && this.N.vstup(e); }
}
