// Reštart misie: začiatok odznova kedykoľvek počas misie aj po zlyhaní, za polovicu ceny odomknutia (cenu, platbu a súhlas dvojice drží includes/restart.php).
// Funkcie sa pridávajú do triedy Online (src/online.js). Misia vlaku sa spustí s tým istým vlakom, trasou a variáciou, misie bane a nočná misia s drezinou majú vlastný začiatok.
import { suma, ciele } from './misie.js';
import { misiaPodla, nastavHlavne } from './misie-moje.js';

const DLHO = 180000; // ms po zlyhaní, počas ktorých sa ešte ponúka reštart

export const RESTART = {
  /** čo sa teraz dá reštartovať: { vl = id misie na serveri, kluc = rozohratá misia, q = jazda, bm alebo drez } alebo null */
  resMozem() {
    const b = this.h.bana && this.h.bana(), d = this.h.drez && this.h.drez(), c = this.cp, m = c && c.misia, p = this.h.spol && this.h.spol.d, t = Date.now() - DLHO; if (b && b.on) return { vl: 'bm-' + b.id, bm: 1 }; if (d && d.on) return { vl: 'drezina', drez: 1 }; const pa = this.h.para && this.h.para(); if (pa && pa.on) return { vl: 'para', drez: 2 }; const vy = this.h.vykres && this.h.vykres(); if (vy && vy.on) return { vl: 'vykres', drez: 3 }; const ko = this.h.kocka && this.h.kocka(); if (ko && ko.on) return { vl: 'kocka', drez: 4 };
    if (m) return m.vl && !c.gvd && (!m.koniec || m.zle) ? { vl: m.vl, kluc: 'm' + m.id, q: this.resQ } : null; if (p && !p.vediem && (p.karc || p.dm)) return { vl: '', pomocnik: 1 };
    if (b && b.resT > t && b.resT > ((this.resB && this.resB.t) || 0)) return { vl: 'bm-' + b.id, bm: 1 }; return this.resB && this.resB.t > t ? this.resB : null;
  },
  /** misia vlaku sa končí bez splnenia: reštart sa ešte chvíľu ponúka */
  resKoniec() { const r = this.cp && this.cp.misia && this.resMozem(); if (r && !r.bm && !r.drez) this.resB = { ...r, t: Date.now() }; },
  /** tlačidlo do panela misie; keď niektorá úloha nevyšla, vidno ho aj na malom paneli */
  resTlacidlo(c) { const m = c.misia; return m && m.vl && !c.gvd && !c.hotovo ? `<button type="button" data-res class="${m.kroky && m.kroky.L.some((q) => q.s === 'zle') ? 'zlyh' : ''}">Reštartovať misiu</button>` : ''; },
  /** karta s cenou a zostatkom, potvrdenie */
  async restart() {
    const r = this.resMozem(), e = this.h.esc; if (!r) return this.h.toast('Túto misiu už reštartovať nemožno, vyber si ju v ponuke Hrať online.', 'bad'); const K = this.h.karta(), beh = () => this.h.S.run && !this.h.S.havaria, spat = () => { K.parentNode.hidden = true; if (!beh()) this.h.openMenu(); }; this.h.skryMenu();
    K.innerHTML = '<h2>Reštartovať misiu</h2><p>Zisťujem cenu…</p>'; let i; try { i = r.drez ? { n: r.drez === 3 ? 'Výkres z roku 1940' : r.drez === 4 ? 'Kocka číslo sedem' : r.drez === 2 ? 'Posledná para' : 'Nočná zmena vo Vrútkach', cena: 0, druhy: '', vediem: 1 } : await this.resInfo(r); } catch (x) { i = { zam: x.message, n: '' }; }
    const malo = i.cena > i.peniaze, nie = i.zam || (malo ? 'Na reštart nemáš dosť peňazí.' : ''); K.innerHTML = `<h2>Reštartovať misiu</h2>${i.n ? `<p><b>${e(i.n)}</b> sa začne odznova. Čo si v nej doteraz urobil, sa neráta.</p>` : ''}${i.cena === undefined ? '' : `<table class="mt-res"><tr><td>Cena reštartu</td><td>${i.cena ? suma(i.cena) : 'zadarmo'}</td></tr>${i.cena ? `<tr><td>Na účte máš</td><td>${suma(i.peniaze)}</td></tr>${malo ? '' : `<tr><td>Zostane ti</td><td>${suma(i.peniaze - i.cena)}</td></tr>`}` : ''}</table>`}${i.druhy && !nie ? `<p>Súhlasiť musí aj ${e(i.druhy)}.${i.cena ? ' Platíš ty.' : ''}</p>` : ''}${nie ? `<p class="zle">${e(nie)}</p>` : ''}<div class="go">${nie ? '' : `<button class="main" data-r>${i.druhy ? 'Navrhnúť reštart' : i.cena ? 'Reštartovať za ' + suma(i.cena) : 'Reštartovať'}</button>`}<button data-z>Späť</button></div>`;
    K.querySelector('[data-z]').onclick = spat; const b = K.querySelector('[data-r]'); if (!b) return; b.onclick = async () => {
      b.disabled = true; if (!i.druhy) return this.resSpusti(b, r, i, K); try { const o = await this.api({ akcia: 'resziadaj', vl: r.vl }); if (o.netreba) return this.resSpusti(b, r, i, K); this.resCaka = { r, i, K, b }; b.textContent = `Čakám na súhlas, ${i.druhy}`; setTimeout(() => { if (this.resCaka && this.resCaka.b === b) { this.resCaka = null; b.disabled = false; b.textContent = 'Navrhnúť znova'; } }, 60000); } catch (x) { b.disabled = false; this.h.toast(e(x.message), 'bad'); }
    };
  },
  /** cena a kľúč rozohratej misie; keď na predošlý pokus neprišla odpoveď, pošle sa jeho kľúč a server ho druhýkrát neúčtuje */
  resInfo(r) { const n = this.resNed; return this.api({ akcia: 'resinfo', vl: r.vl, ...(n && n.vl === r.vl && Date.now() - n.t < 120000 ? { kluc: n.kluc } : {}) }); },
  /** začne misiu odznova; K = otvorená karta */
  async resSpusti(b, r, i, K) {
    const zle = (t) => { b.disabled = false; this.h.toast(this.h.esc(t), 'bad'); }; this.resCaka = null; if (r.drez) { K.parentNode.hidden = true; return (r.drez === 3 ? this.h.vykres() : r.drez === 4 ? this.h.kocka() : r.drez === 2 ? this.h.para() : this.h.drez()).odznova(); } let kluc = i.kluc; if (!kluc) try { kluc = (await this.resInfo(r)).kluc; } catch (x) { return zle(x.message); } if (!this.resNed || this.resNed.kluc !== kluc) this.resNed = { vl: r.vl, kluc, t: Date.now() };
    if (r.bm) { const b = this.h.bana(); K.parentNode.hidden = true; await b.odznova(r.vl.slice(3), kluc); if (b.on) this.resNed = null; return; }
    await Promise.all([this.mapaP, this.grafP]); let q = r.q && r.q.vl && r.q.vl.id === r.vl ? r.q : null; if (!q) { const f = misiaPodla(r.vl, { stanice: this.st, g: this.m.g, mam: (st) => this.mam(st), C: (st) => ciele(this.m.g, this.st, st, true), el: (c) => (this.h.nap ? this.h.nap.trasa(c.p) : true), supravy: this.h.supravy().filter((s) => !s.moj) }); q = f && { ...f.q, zac: f.st, pridel: 1 }; } /* po obnovení stránky hra jazdu nepozná */
    if (!q) return zle('Misia sa teraz nedá pripraviť, vyber si ju v ponuke Hrať online.');
    this.vyKarta = K; await this.vyStart(b, { ...q, znova: 1, restart: kluc });
  },
  /** začne misiu podľa čísla bez výberu v menu: druhý hráč v misiách z Košíc (src/kosice-vlaky.js) */
  async zacniMisiu(id) {
    await Promise.all([this.mapaP, this.grafP]); const h = await this.api({ akcia: 'kvstav', chcem: 1 }).catch(() => null); if (h && h.hlavne) nastavHlavne(h.hlavne); const f = misiaPodla(id, { stanice: this.st, g: this.m.g, mam: (st) => this.mam(st), C: (st) => ciele(this.m.g, this.st, st, true), el: (c) => (this.h.nap ? this.h.nap.trasa(c.p) : true), supravy: this.h.supravy().filter((s) => !s.moj) }); if (!f) throw new Error('Misia sa teraz nedá pripraviť, obnov stránku a skús to znova.');
    const K = this.h.karta(); this.h.skryMenu(); K.innerHTML = '<h2>Pripravujem vlak</h2>'; this.vyKarta = K; if (!(await this.vyStart(document.createElement('button'), { ...f.q, zac: f.st, pridel: 1, znova: 1 }))) K.parentNode.hidden = true;
  },
  /** správy dvojice: návrh, súhlas a odmietnutie */
  resSprava(m) {
    const e = this.h.esc, kto = m.meno; if (m.typ === 'spolres') { this.h.snd.radio(0.7); const odp = (ano) => this.api({ akcia: 'resodp', ano }).then((o) => { if (ano && o.vediem) this.resVodic(o.id); }).catch((x) => this.h.toast(e(x.message), 'bad')); return this.radio(kto, `Začneme misiu ${m.text} odznova? Reštart zaplatím ja.`, () => odp(1), () => odp(0), ['Súhlasiť', 'Nesúhlasiť', 'Dobre, ideme odznova.', 'Radšej pokračujme.']); }
    const c = this.resCaka; this.resCaka = null; if (m.typ === 'spolresnie') { if (c) { c.b.disabled = false; c.b.textContent = 'Navrhnúť znova'; } return this.h.toast(`<b>${e(kto)}</b> s reštartom nesúhlasí.`, 'bad'); }
    this.h.toast(`<b>${e(kto)}</b> súhlasí, misia sa začína odznova.`); if (this.h.spol.vediem) return c ? this.resSpusti(c.b, c.r, c.i, c.K) : this.resVodic(m.text); if (c) c.K.parentNode.hidden = true;
  },
  /** vodič spustí dohodnutý reštart, aj keď kartu nemá otvorenú */
  resVodic(id) { const r = this.resMozem(); if (!r || r.vl !== id) return this.h.toast('Misia sa medzitým zmenila, reštart sa nedá spustiť.', 'bad'); const K = this.h.karta(); this.h.skryMenu(); K.innerHTML = '<h2>Reštartovať misiu</h2><p>Pripravujem misiu od začiatku…</p><div class="go"><button data-z>Späť</button></div>'; K.querySelector('[data-z]').onclick = () => { K.parentNode.hidden = true; if (!this.h.S.run) this.h.openMenu(); }; return this.resSpusti(document.createElement('button'), r, {}, K); },
};
