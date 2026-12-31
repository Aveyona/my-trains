// Obrazovka Hrať online: vľavo druh jazdy a stanica, v strede zoznam, vpravo mapa s trasou a vlakový príkaz k vybranej jazde.
// Na telefóne je najprv zoznam, mapa a príkaz sa otvoria po výbere. Zoznamy a štart jázd sú vo vyber.js a zmena.js.
import { JoMapa } from './jo-mapa.js';
import { historiaHtml, historiaVideo } from './miesto-historia.js';
import { PRIBEHY } from './pribehy-stanic.js';
import { postupMisie, postupHtml, postupRiadky } from './postup.js';
import { smieSpr } from './nastup-mapa.js';
import { vyberMisiu } from './spolocne.js';
import { TYPY_JAZDY, profilHtml, zamHtml } from './misie.js';

const IK = { spr: 'M5 7c0-3 14-3 14 0v2H5zM7 9v2a5 5 0 0 0 10 0V9M4 21a8 8 0 0 1 16 0M12 16v3', cest: 'M12 3a2.5 2.5 0 1 0 .01 0M9 21v-6H7V10a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5h-2v6M19 14h3v5h-3z', osobny: 'M5 3h14v13H5zM5 9h14M8 20l2-4M16 20l-2-4M8.5 12.5h.01M15.5 12.5h.01', nakladny: 'M2 8h13v9H2zM15 11h4l3 3v3h-7M6 19a2 2 0 1 0 .01 0M18 19a2 2 0 1 0 .01 0', servis: 'M14 4a5 5 0 0 0-5 7l-6 6 3 3 6-6a5 5 0 0 0 7-6l-3 3-3-1-1-3z', posun: 'M3 17h18M3 12h7l4-6h7M17 3l4 3-4 3', pribehy: 'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14' };
const ikona = (k) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IK[k] || IK.osobny}"/></svg>`;

/** trasa z cestaStanic → čísla staníc */
export const stanice = (p) => (p || []).map((q) => q.k >> 1);

export const JO = {
  /** celá obrazovka okolo zoznamu; ako = záložky [[kľúč, meno]], hore a dole = ďalšie časti ľavého stĺpca */
  joKostra(card, ako, { hore = '', dole = '', stanica }) {
    const e = this.h.esc, y = this.vy; card.innerHTML = `<div class="jo" data-krok="zoznam"><div class="jo-l"><div class="jo-h"><h2>Hrať online</h2><button type="button" data-z>Späť</button></div><div class="typy">${Object.entries(TYPY_JAZDY).map(([k, t]) => `<button data-typ="${k}" aria-pressed="${k === y.typ}" title="${e(t.t)}">${ikona(k)}<b>${t.n}</b></button>`).join('')}<button data-typ="spr" class="prb${smieSpr(this.cfg) ? '' : ' zam'}" aria-pressed="${y.typ === 'spr'}" title="${smieSpr(this.cfg) ? 'Vyberieš si vlak s cestujúcimi a pracuješ v ňom ako sprievodca' : 'Najprv si sprav krátky výcvik sprievodcu'}">${ikona('spr')}<b>Sprievodca</b>${smieSpr(this.cfg) ? '' : '<svg class="zk" viewBox="0 0 24 24" role="img" aria-label="zamknuté"><path d="M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3"/></svg>'}</button><button data-typ="cest" class="prb" aria-pressed="${y.typ === 'cest'}" title="Bez vlastného vlaku: kúpiš si lístok a cestuješ vlakmi podľa poriadku">${ikona('cest')}<b>Cestujúci</b></button><button data-typ="pribehy" class="prb" aria-pressed="${y.typ === 'pribehy'}" title="Misie, ktoré odomkne podiel v stanici">${ikona('pribehy')}<b>${PRIBEHY}</b></button></div><label class="st"><small>${stanica}</small><span class="find" data-h="st"><input type="search" autocomplete="off" spellcheck="false" aria-label="${stanica}" value="${e(this.meno(y.st))}"><span class="list" hidden></span></span></label><div data-o="obt"></div>${hore}<div class="jo-pr">${profilHtml(this.cfg.profil, this.cfg.meno, e)}<div class="go">${dole}<button data-pre>Preteky</button><button data-z>Späť</button></div></div></div>
<div class="jo-z"><div class="seg">${ako.map(([k, t]) => `<button data-ako="${k}" aria-pressed="${k === y.ako}">${t}</button>`).join('')}</div><div data-o="telo"></div></div>
<div class="jo-p"><button type="button" class="jo-spat" data-krok="zoznam">‹ Zoznam jázd</button><div class="jo-m"></div><div class="jo-v"><div data-o="prikaz"></div><div class="jo-c"><div data-o="cena"></div><button class="main" data-g>Štart</button></div></div></div>
<div class="jo-d"><span data-o="dole"></span><button type="button" data-krok="prikaz">Príkaz a mapa</button></div></div>`;
    const J = card.firstElementChild; J.querySelectorAll('button[data-krok]').forEach((b) => { b.onclick = () => this.joKrok(b.dataset.krok); }); this.joMapa = null;
  },
  /** ťuknutie na hociktorú stanicu na mape: čo s ňou */
  joBod(J, i) {
    const e = this.h.esc, m = J.querySelector('.jo-p>.jo-m'), A = this.vyBod(i); let B = m.querySelector('.jo-bod'); this.joMapa.oznac(i); if (!B) { B = document.createElement('div'); B.className = 'jo-bod'; m.append(B); }
    const zavri = () => { B.remove(); this.joMapa.oznac(-1); }; B.innerHTML = `<b>${e(this.meno(i))}</b>${A.map(([t], k) => `<button type="button" data-a="${k}">${t}</button>`).join('')}<button type="button" data-a="x" aria-label="Zavrieť">✕</button>`; B.onclick = (ev) => { const b = ev.target.closest('[data-a]'); if (!b) return; zavri(); if (b.dataset.a !== 'x') A[+b.dataset.a][1](); };
  },
  joKrok(k) { const J = this.vyKarta && this.vyKarta.querySelector('.jo'); if (J) { J.dataset.krok = k; if (k === 'prikaz') J.querySelector('.jo-v').scrollTop = 0; } },
  /** riadok zoznamu */
  joRiadok(q) { const e = this.h.esc; return `<button data-v="${q.v}" class="jz${q.zam ? ' zam' : ''}" aria-pressed="false"><span><b>${e(q.nazov)}</b><small>${e(q.pod || '')}</small>${q.zn ? `<small class="zn2">${e(q.zn)}</small>` : ''}${zamHtml(q.zam)}</span>${q.eur ? `<em>${e(q.eur)}</em>` : ''}</button>`; },
  /** Q = jazdy { v, nazov, pod, ciel, p, eur, xp, t, tab: [[názov, hodnota]], riadky: [[názov, html]], zam, nie, tl, hl, cin, post = z čoho sa poskladá postup (src/postup.js), kup = zamknutá, ale tlačidlo ju pomôže odomknúť, mapa: { ciel, z } = iné body na mape }; v = predvolená; fn(v) pri výbere.
   *  Jazda s cin sa nevyberá, klik na mape ju hneď vykoná (presun do inej stanice). */
  joJazdy(T, g, Q, v, fn = () => {}) {
    const y = this.vy, kl = [y.typ, y.ako, y.st].join(), M = new Map(Q.map((q) => [q.v, q])), J = T.closest('.jo'), O = (k) => J.querySelector(`[data-o="${k}"]`), e = this.h.esc; if (y.sel && y.sel.kl === kl) { const q = Q.find((x) => (x.id ?? x.v) === y.sel.id && !x.cin); if (q) v = q.v; }
    const ukaz = (n, klik) => {
      const q = M.get(n); if (!q) return; if (q.cin) return q.cin(); if (klik) { y.sel = { kl, id: q.id ?? q.v }; this.joKrok('prikaz'); } T.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.v === n))); { const b = T.querySelector(`[data-v="${n}"]`); if (b && klik) b.scrollIntoView({ block: 'nearest' }); }
      const d = new Date(), P = postupMisie(q.post); O('prikaz').innerHTML = `<div class="cis"><span>${e(q.hl || 'Vlakový príkaz')}</span><span>${d.toLocaleDateString('sk-SK', { day: 'numeric', month: 'numeric' })} ${d.toLocaleTimeString('sk-SK', { hour: 'numeric', minute: '2-digit' })}</span></div><h3>${e(q.nazov)}</h3>${q.ciel >= 0 && q.trasa !== '' ? `<div class="tr">${e(q.trasa || this.meno(q.z ?? y.st) + ' › ' + this.meno(q.ciel))}</div>` : ''}${q.t ? `<p>${e(q.t)}</p>` : ''}${q.tab && q.tab.length ? `<div class="tab">${q.tab.map(([a, b]) => `<div><small>${a}</small><b>${e(b)}</b></div>`).join('')}</div>` : ''}${postupHtml(P, e, !q.zam && !!this.h.pozvi)}<dl>${(q.riadky || []).concat(postupRiadky(P, e)).filter((r) => r[1]).map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}${q.zam ? `<dt>Zamknuté</dt><dd class="nie">${e(q.zam)}</dd>` : ''}</dl>${historiaHtml(q.hist, e)}`; historiaVideo(O('prikaz')); { const b = O('prikaz').querySelector('[data-pz2]'); if (b) b.onclick = () => { vyberMisiu(q.post && q.post.id, q.nazov); this.h.pozvi(); }; } if (klik) vyberMisiu(q.post && q.post.id, q.nazov);
      O('cena').innerHTML = (q.eur ? `<b>${e(q.eur)}</b>` : '') + (q.pozn ? `<small>${e(q.pozn)}</small>` : ''); O('dole').innerHTML = `<b>${e(q.nazov)}</b><small>${e([q.ciel >= 0 ? this.meno(q.ciel) : '', q.eur].filter(Boolean).join(', '))}</small>`; g.textContent = q.tl || 'Štart'; g.disabled = !!((q.zam && !q.kup) || q.nie); fn(n); if (this.joMapa) this.joMapa.vyber(n);
    };
    T.querySelectorAll('[data-v]').forEach((b) => { b.onclick = () => ukaz(+b.dataset.v, 1); }); if (!M.has(v)) { O('prikaz').innerHTML = '<div class="cis"><span>Vlakový príkaz</span></div><h3>Žiadna jazda</h3><p>Vyber inú stanicu alebo iný druh vlaku.</p>'; O('cena').innerHTML = O('dole').innerHTML = ''; g.disabled = true; } else ukaz(v);
    const od = y.st, daj = () => { this.joMapa.h.vyber = (n) => ukaz(n, 1); { const vl = T.querySelector('.plv'), B = J.querySelector('.jo-bod'); this.joMapa.h.bod = vl ? (i) => this.joBod(J, i) : null; if (B) B.remove(); this.joMapa.oz = -1; this.joMapa.zs = vl ? y.pl.cez : []; } /* na stanice sa ťuká len pri pláne vlastného vlaku */ this.joMapa.daj(Q.map((q) => ({ v: q.v, ciel: q.ciel ?? -1, z: q.z ?? od, p: q.p || [], eur: q.eur || q.zn || '', zam: !!q.zam, ...q.mapa })), od); const a = J.querySelector('[data-v][aria-pressed="true"]'); this.joMapa.vyber(a ? +a.dataset.v : v); };
    if (this.joMapa) daj(); else setTimeout(() => { if (!J.isConnected || !this.tr) return; if (!this.joMapa) this.joMapa = new JoMapa(J.querySelector('.jo-m'), { tr: this.tr, hr: this.hr, st: this.st, esc: e }); daj(); }, 30); // mapa až po zozname
  },
};
