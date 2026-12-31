// Karta „Obchod“ v okne Môj biznis: ponuky medzi hráčmi (predaj aj kúpa) a posielanie herných eur. O cenách, stropoch aj prevode rozhoduje server (includes/obchod.php), tu sú len formuláre.
import { suma } from './misie.js';

const DRUHY = [['stanica', 'Podiely v staniciach'], ['priemysel', 'Podniky'], ['sypka', 'Obilné silá'], ['bana', 'Zlaté bane'], ['vozidlo', 'Rušne a vozne']], CO = [['predaj', 'Predať'], ['kupa', 'Kúpiť od hráča'], ['eur', 'Poslať eurá']];
const cislo = (t) => { const s = String(t).replace(/[\s\u00a0€]/g, ''); return /^\d{1,11}$/.test(s) ? +s : NaN; }, den = (n) => `${n} ${n === 1 ? 'deň' : n < 5 ? 'dni' : 'dní'}`;
const kluc = () => [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, '0')).join('');

export class Obchod {
  /** h ako v biznis.js */
  constructor(h) { this.h = h; this.co = 'predaj'; this.cisti(); }
  cisti() { this.f = { vec: '', ks: 1, cena: '', eur: '', vsetkym: 1 }; this.komu = null; this.L = null; this.jeho = null; this.razPre = null; }
  async otvor(B) {
    this.B = B; B.innerHTML = '<p>Načítavam obchod…</p>';
    try { const r = await this.h.posli(this.h.url('obchod'), { akcia: 'stav' }); if (!r || !r.nast) throw new Error('Obchod sa nepodarilo načítať. Skús to o chvíľu znova.'); if (this.B === B && B.isConnected) this.prijmi(r); } catch (e) { if (this.B === B) B.innerHTML = `<p class="zle">${this.h.esc(e.message)}</p>`; }
  }
  prijmi(r) { this.r = r; if (r.profil) this.h.prisla(r); this.kresli(); }
  vyber() {}

  // ---------------------------------------------------------------- obsah
  kresli() {
    const { r } = this, n = r.nast, L = (t, P, prazdne) => (P.length || prazdne ? `<section><h3>${t}</h3>${P.length ? `<ul class="ob-l">${P.map((q) => this.ponuka(q)).join('')}</ul>` : `<p>${prazdne}</p>`}</section>` : '');
    this.B.innerHTML = `<div class="fi obz">${r.nie ? `<section><p class="zle">${this.h.esc(r.nie)}</p></section>` : ''}${L('Ponuky pre teba', r.mne)}${r.nie ? '' : `<section><h3>Nový obchod</h3><div class="fi-o" role="group" aria-label="Čo chceš urobiť">${CO.map(([k, t]) => `<button type="button" data-a="obco" data-v="${k}" aria-pressed="${k === this.co}">${t}</button>`).join('')}</div><div class="ob-f"></div></section>`}${L('Tvoje ponuky', r.moje)}${L('Ponuky pre všetkých', r.vsetkym, 'Nikto teraz nič neponúka.')}
      ${r.historia.length ? `<section><h3>Posledné prevody</h3><ul class="ob-h">${r.historia.map((q) => { const d = new Date(q.cas * 1000); return `<li><span><b>${this.h.esc(q.n)}</b> <small>${d.getDate()}. ${d.getMonth() + 1}., ${q.eur < 0 ? (q.druh === 'eur' ? 'pre' : 'od') : q.druh === 'eur' ? 'od' : 'pre'} ${this.h.esc(q.kto)}</small></span><em class="${q.eur < 0 ? 'zle' : 'dob'}">${q.eur < 0 ? '−' : '+'}${suma(Math.abs(q.eur))}</em></li>`; }).join('')}</ul></section>` : ''}
      <section><h3>Ako to funguje</h3><p>Ponuka platí ${den(n.dni)}. Majetok aj peniaze sa vymenia naraz, až keď druhý hráč ponuku prijme. Cena môže byť od ${n.cenaod} do ${n.cenado} % hodnoty.</p><p>Za deň môžeš mať ${n.denne} obchodov, poslať najviac ${suma(n.posle)} a dostať najviac ${suma(n.prijme)}.${n.drzat ? ` Čo práve kúpiš, môžeš predať inému hráčovi po ${n.drzat} hodinách.` : ''}</p><p>Predať sa nedá, čo sa získava misiami: odmeny, cvičný rušeň, farmy a podiel v Čiernom Balogu. Vlastné depo predáš hre.</p></section></div>`;
    this.formular();
  }
  ponuka(q) {
    const { esc } = this.h, kupujem = !q.predavam, malo = !q.moja && kupujem && q.cena > this.h.penaze(), o = q.moja ? (q.typ === 'predaj' ? `Predávaš${q.komu ? ' hráčovi ' + esc(q.komu) : ' všetkým'}` : `Chceš kúpiť od hráča ${esc(q.komu)}`) : q.typ === 'predaj' ? `Predáva ${esc(q.od)}` : `${esc(q.od)} to chce od teba kúpiť`, zost = Math.max(1, Math.ceil((q.do - this.r.cas) / 86400));
    const T = q.moja ? `<button type="button" data-a="obzrus" data-v="${q.id}">Zrušiť</button>` : `${this.r.nie ? '' : `<button type="button" class="main" data-a="obber" data-v="${q.id}"${q.nie || malo ? ' disabled' : ''}>${kupujem ? 'Kúpiť' : 'Predať'} za ${suma(q.cena)}</button>`}${q.mne ? `<button type="button" data-a="obzrus" data-v="${q.id}">Odmietnuť</button>` : ''}`;
    return `<li><div><b>${esc(q.n)}</b>${q.m ? ` <small>${esc(q.m)}</small>` : ''}<p>${o}. Hodnota je ${suma(q.hodnota)}, ponuka platí ešte ${den(zost)}.</p>${q.nie || malo ? `<p class="zle">${q.nie ? esc(q.nie) : `Chýba ti ${suma(q.cena - this.h.penaze())}.`}</p>` : ''}</div><strong>${suma(q.cena)}</strong><div class="ob-t">${T}</div></li>`;
  }
  /** vybraná vec z ponuky majetku */
  get vec() { return ((this.co === 'kupa' ? this.jeho : this.r.majetok) || []).find((q) => q.druh + '|' + q.vec === this.f.vec) || null; }
  /** cena od, do a hodnota pre zvolený počet kusov; s pôžičkou sa nedá predať pod hodnotu ani kúpiť nad ňu */
  medze(v) { const n = this.r.nast, h = v.hodnota * this.kusy(v), d = this.r.dlh; return { h, od: d && this.co === 'predaj' ? h : Math.max(1, Math.ceil(h * n.cenaod / 100)), do: d && this.co === 'kupa' ? h : Math.max(1, Math.floor(h * n.cenado / 100)) }; }
  kusy(v) { return v.pct ? Math.max(1, Math.min(v.ks, this.f.ks || 1)) : 1; }
  hrac(popis) {
    const { esc } = this.h; if (this.komu) return `<p class="ob-k">${popis}: <b>${esc(this.komu.m)}</b> <button type="button" data-a="obiny">Zmeniť</button></p>`;
    return `<label>${popis}<input type="search" name="obhrac" autocomplete="off" maxlength="40" placeholder="Napíš časť mena"></label><div class="ob-n" role="status"></div>`;
  }
  formular() {
    const E = this.B.querySelector('.ob-f'); if (!E) return; const { r, f } = this, { esc } = this.h, c = this.co; let t;
    if (c === 'eur') t = r.dlh ? '<p>Kým splácaš pôžičku, eurá posielať nemôžeš.</p>' : `${this.hrac('Komu')}<label>Koľko (€)<input name="obeur" inputmode="numeric" autocomplete="off" value="${esc(f.eur)}"></label><p>Dnes môžeš poslať ešte ${suma(Math.max(0, r.nast.posle - r.dnes.poslal))}.</p>`;
    else {
      const M = c === 'kupa' ? this.jeho : r.majetok, v = this.vec, sel = (L) => `<label>Čo<select name="obvec"><option value="">Vyber</option>${[...DRUHY, ...Object.entries(r.druhy || {})].map(([k, n]) => { const O = L.filter((q) => q.druh === k); return O.length ? `<optgroup label="${n}">${O.map((q) => `<option value="${esc(q.druh + '|' + q.vec)}"${q.druh + '|' + q.vec === f.vec ? ' selected' : ''}${q.nie ? ' disabled' : ''}>${esc(q.n)}${q.m ? ' ' + esc(q.m) : ''}${q.pct ? `, ${c === 'kupa' ? 'má' : 'máš'} ${q.ks * q.pct} %` : ''}, ${suma(q.hodnota)}${q.pct ? ` za ${q.pct} %` : ''}${q.nie ? ' (teraz nie)' : ''}</option>`).join('')}</optgroup>` : ''; }).join('')}</select></label>`;
      const N = new Map(); for (const q of M || []) if (q.nie) N.set(q.nie, [...(N.get(q.nie) || []), q.n]); t = c === 'kupa' ? this.hrac('Od koho') : '';
      if (c === 'kupa' && !this.komu) t += '<p>Vyber hráča a uvidíš, čo od neho môžeš kúpiť. Dostane správu a rozhodne sa sám.</p>'; else if (!M) t += '<p>Načítavam jeho majetok…</p>';
      else if (!M.length) t += `<p>${c === 'kupa' ? 'Tento hráč nemá nič, čo by sa dalo predať.' : 'Zatiaľ nemáš nič, čo by sa dalo predať inému hráčovi.'}</p>`;
      else {
        t += sel(M) + [...N].map(([d, L]) => `<p>${esc([...new Set(L)].slice(0, 4).join(', '))}${new Set(L).size > 4 ? ' a ďalšie' : ''}: ${esc(d[0].toLowerCase() + d.slice(1))}</p>`).join('');
        if (v) { const m = this.medze(v); t += `${v.pct && v.ks > 1 ? `<label>${v.pct > 1 ? `Koľko dielov po ${v.pct} %` : 'Koľko percent'} (najviac ${v.ks})<input type="number" name="obks" inputmode="numeric" min="1" max="${v.ks}" value="${this.kusy(v)}"></label>` : ''}<label>Cena spolu (€)<input name="obcena" inputmode="numeric" autocomplete="off" value="${esc(f.cena)}"></label><p class="ob-m">${this.pomoc(m)}</p>`; }
        if (v && c === 'predaj') t += `<div class="fi-o" role="group" aria-label="Komu to ponúkneš"><button type="button" data-a="obkomu" data-v="1" aria-pressed="${!!f.vsetkym}">Všetkým hráčom</button><button type="button" data-a="obkomu" data-v="0" aria-pressed="${!f.vsetkym}">Jednému hráčovi</button></div>${f.vsetkym ? '' : this.hrac('Komu')}`;
      }
    }
    E.innerHTML = `${t}<p class="ob-v zle" role="status"></p><button type="button" class="main" data-a="obposli"></button>`; this.stavTlacidla();
  }
  pomoc(m) { return `Hodnota je ${suma(m.h)}. ${m.od > m.do ? '' : `Cena môže byť od ${suma(m.od)} do ${suma(m.do)}.`}${this.r.dlh ? ' Rozpätie je užšie, lebo splácaš pôžičku.' : ''}`; }
  /** čo formuláru chýba; '' = môže sa poslať, null = ešte nie je vyplnený */
  chyba() {
    const { r, f, co } = this; if (co === 'eur') { if (r.dlh || !this.komu || f.eur === '') return null; const e = cislo(f.eur); return !e ? 'Napíš celé číslo.' : e > this.h.penaze() ? 'Toľko na účte nemáš.' : e > r.nast.posle - r.dnes.poslal ? 'To je viac, ako dnes ešte môžeš poslať.' : ''; }
    const v = this.vec; if (!v || f.cena === '' || ((co === 'kupa' || !f.vsetkym) && !this.komu)) return null; const m = this.medze(v), e = cislo(f.cena); return !e ? 'Napíš cenu ako celé číslo.' : e < m.od || e > m.do ? `Cena musí byť od ${suma(m.od)} do ${suma(m.do)}.` : co === 'kupa' && e > this.h.penaze() ? 'Toľko na účte nemáš.' : '';
  }
  stavTlacidla() {
    const K = this.B.querySelector('[data-a=obposli]'); if (!K) return; const x = this.chyba(), e = cislo(this.co === 'eur' ? this.f.eur : this.f.cena); this.B.querySelector('.ob-v').textContent = x || ''; K.disabled = x !== '';
    K.textContent = this.co === 'eur' ? (x === '' ? `Poslať ${suma(e)}` : 'Poslať eurá') : this.co === 'predaj' ? 'Ponúknuť na predaj' : 'Poslať ponuku';
  }

  // ---------------------------------------------------------------- ovládanie
  vstup(e) {
    const { f } = this; if (!/^ob/.test(e.name || '')) return false;
    if (e.name === 'obhrac') this.hladaj(e.value); else if (e.name === 'obvec') { f.vec = e.value; f.ks = 1; const v = this.vec; f.cena = v ? String(this.medze(v).h) : ''; this.formular(); this.B.querySelector('[name=obvec]').focus(); return true; } else if (e.name === 'obeur') f.eur = e.value; else if (e.name === 'obcena') f.cena = e.value;
    else if (e.name === 'obks') { f.ks = Math.round(+e.value) || 1; const m = this.medze(this.vec); f.cena = String(m.h); this.B.querySelector('[name=obcena]').value = f.cena; this.B.querySelector('.ob-m').textContent = this.pomoc(m); } this.stavTlacidla(); return true;
  }
  hladaj(t) {
    clearTimeout(this.cas); const E = this.B.querySelector('.ob-n'); if (t.trim().length < 2) { E.textContent = ''; return; }
    this.cas = setTimeout(async () => { const mm = (this.hl = {}); try { const r = await this.h.posli(this.h.url('obchod'), { akcia: 'hladaj', text: t }); if (this.hl !== mm || !E.isConnected) return; this.L = r.l; E.innerHTML = r.l.length ? r.l.map((q) => `<button type="button" data-a="obhr" data-v="${q.id}">${this.h.esc(q.m)}</button>`).join('') : 'Taký hráč tu nie je.'; } catch (e) { if (E.isConnected) E.textContent = e.message; } }, 300);
  }
  klik(a, v) {
    if (!/^ob/.test(a)) return false; const { f } = this;
    if (a === 'obco') { this.co = v; this.cisti(); this.kresli(); this.B.querySelector(`[data-a=obco][data-v=${v}]`).focus(); }
    else if (a === 'obkomu') { f.vsetkym = +v; this.komu = null; this.formular(); this.B.querySelector(`[data-a=obkomu][data-v="${v}"]`).focus(); }
    else if (a === 'obiny') { this.komu = this.jeho = null; if (this.co === 'kupa') { f.vec = ''; f.cena = ''; } this.formular(); this.B.querySelector('[name=obhrac]').focus(); }
    else if (a === 'obhr') { this.komu = (this.L || []).find((q) => q.id === +v) || null; this.formular(); const e = this.B.querySelector('.ob-f :is(select,[name=obeur],[data-a=obposli])'); if (e) e.focus(); if (this.co === 'kupa' && this.komu) this.nacitajMajetok(this.komu); }
    else if (a === 'obposli') { if (this.chyba() === '') this.h.potvrd(this.oPonuke()).then((ano) => ano && this.odosli()); }
    else if (a === 'obzrus') this.posli({ akcia: 'zrus', id: +v }, 'Ponuka je zrušená.');
    else if (a === 'obber') { const q = [...this.r.mne, ...this.r.vsetkym].find((x) => x.id === +v); if (q) this.h.potvrd({ co: q.predavam ? 'predať' : 'kúpiť', n: q.n, eur: q.predavam ? q.cena - (q.popl || 0) : -q.cena, cena: q.cena, t: q.popl ? `Centrálna banka si z ceny nechá ${suma(q.popl)} ako poplatok.` : '' }).then((ano) => ano && this.posli({ akcia: 'prijmi', id: q.id, cena: q.cena }, q.predavam ? `Predané. Na účet ti prišli peniaze za: ${q.n}.` : `Kúpené: ${q.n}.`)); }
    return true;
  }
  async nacitajMajetok(kto) { try { const r = await this.h.posli(this.h.url('obchod'), { akcia: 'majetok', komu: kto.id }); if (this.komu === kto) { this.jeho = r.majetok; this.formular(); } } catch (e) { if (this.komu === kto) { this.komu = null; this.formular(); this.h.hlas(e.message, 1); } } }
  /** otázka pred odoslaním formulára */
  oPonuke() {
    const { f, komu, vec: v } = this, c = cislo(f.cena); if (this.co === 'eur') return { co: 'poslať', n: `Hráčovi ${komu.m}`, eur: -cislo(f.eur), t: 'Poslané eurá sa nedajú vrátiť.' };
    const p = `Podiel ${this.kusy(v) * v.pct} %`, n = !v.pct ? v.n : v.druh === 'stanica' ? `${p} v stanici ${v.n}` : `${p}: ${v.n}`; return this.co === 'predaj' ? { co: 'ponúknuť', n, cena: c, t: `${komu ? `Ponuku dostane ${komu.m}.` : 'Ponuku uvidia všetci hráči.'} Peniaze ti prídu, keď ju niekto prijme.` } : { co: 'ponúknuť', n, eur: -c, kedy: 'Po kúpe ti ostane', t: `Ponuku dostane ${komu.m}. Zaplatíš, až keď ju prijme.` };
  }
  async odosli() {
    const { f, komu, vec: v } = this, eur = this.co === 'eur', k = eur ? komu.id + ':' + cislo(f.eur) : ''; if (this.razPre !== k) { this.razPre = k; this.raz = kluc(); } const ok = await this.posli(eur ? { akcia: 'posli', komu: komu.id, eur: cislo(f.eur), raz: this.raz } : { akcia: 'ponuka', typ: this.co, druh: v.druh, vec: v.vec, ks: this.kusy(v), cena: cislo(f.cena), komu: komu ? komu.id : 0 }, eur ? `Hráčovi ${komu.m} sme poslali ${suma(cislo(f.eur))}.` : this.co === 'predaj' ? 'Ponuka je zverejnená. Keď ju niekto prijme, peniaze ti prídu na účet.' : `Ponuku sme poslali hráčovi ${komu.m}.`);
    if (ok) { this.cisti(); this.kresli(); } else if (ok === false) this.razPre = null;
  }
  async posli(b, ok) {
    if (this.caka) return null; this.caka = 1; this.B.classList.add('caka'); let z = true;
    try { const r = await this.h.posli(this.h.url('obchod'), b); if (r.zmena === 'vozidlo') this.h.zmena(); /* vystavené vozidlá v depách */ this.prijmi(r); this.h.hlas(ok); } catch (e) { z = e instanceof TypeError || /^server odpovedal/.test(e.message) ? null : false; /* null = odpoveď neprišla, zopakovanie pôjde s tým istým kľúčom */ this.h.hlas(e.message, 1); try { const r = await this.h.posli(this.h.url('obchod'), { akcia: 'stav' }); if (r && r.nast) this.prijmi(r); } catch { this.kresli(); } } this.caka = 0; this.B.classList.remove('caka'); this.h.hore(); return z;
  }
}
