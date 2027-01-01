// Obsadená stanica vo výbere online jazdy: vlaky hráčov, ktoré v nej stoja. Prázdny sa dá prevziať, do obsadeného sa dá požiadať o prisadnutie.
// O oboch rozhoduje server (mytn_stanvlak_rest v includes/vozne.php), presun k vlaku robí main.js (vezmiVlak, kVlaku).
import { podVlakom } from './zaciatok.js';
const NECINNY = 180, CAKA = 34000; // s bez pohybu ako v peso.js; ms, po ktorých otázka vodičovi zmizne (server čaká 40 s)
const kupene = (d) => [d.rus, ...(d.voz || [])].some((k) => /^[a-z0-9]+?q[0-9a-z]{1,8}$/i.test(k || ''));

export const STANV = {
  /** hráči pri stanici i */
  vStanici(i) { return this.hraci.filter((q) => q.id !== this.cfg.id && this.vek(q) < 25 && this.kdeStoji(q).includes(i)).sort((a, b) => a.id - b.id); },
  /** stanice, v ktorých vlak hráča je: najbližšia do 1,5 km a každá do 300 m; na úzkych koľajach sú zastávky blízko seba */
  kdeStoji(q) {
    const k = q.d.x + ',' + q.d.y; if (q.kdeK === k) return q.kde; let m = 1500, n = -1; const o = []; this.st.forEach((s, i) => { const d = Math.hypot((q.d.x - s.lon / 1e7) * 73200, (q.d.y - s.lat / 1e7) * 111200); if (d < 300) o.push(i); if (d < m) { m = d; n = i; } }); if (n >= 0 && !o.includes(n)) o.push(n); q.kdeK = k; return (q.kde = o);
  },
  /** vlaky hráčov, ktoré naozaj zaberajú koľaj: len online jazda, kto sa hlási; voľná jazda ani preteky inému neprekážajú */
  drziace() { return this.hraci.filter((q) => q.id !== this.cfg.id && q.rezim === 'online' && !q.d.zav && this.vek(q) < 25).map((q) => ({ id: q.id, M: podVlakom(this.h.net, q.d) })); },
  /** pred začiatkom jazdy q: vlak vznikne na voľnej koľaji. Keď žiadna nie je, opustený vlak a vlak skúšobného účtu ju uvoľnia (stanuvolni), len živý hráč ju udrží */
  async uvolniZaciatok(q) {
    for (let i = 0; i < 40 && this.bezi; i++) await new Promise((k) => setTimeout(k, 150)); await this.sync(); const s = this.st[q.zac], blizko = this.hraci.some((x) => x.id !== this.cfg.id && x.rezim === 'online' && this.vek(x) < 25 && Math.hypot((x.d.x - s.lon / 1e7) * 73200, (x.d.y - s.lat / 1e7) * 111200) < 2500); if (!blizko) return;
    const D = await this.h.drziaZaciatok(q.zac, !!(q.s ?? q.smer), q.p ? q.p.slice(1, 4).map((x) => x.k >> 1) : null, (q.voz || []).length);
    for (const id of D) {
      const x = this.hraci.find((y) => y.id === id); if (!x) continue; if (x.tes || ['prazdny', 'kupeny'].includes(this.stavVlaku(x))) try { await this.api({ akcia: 'stanuvolni', hrac: id }); this.hraci = this.hraci.filter((y) => y.id !== id); this.odtH = { id, t: performance.now() }; continue; } catch (e) { /* medzitým sa pohol */ }
      if (!x.tes) throw new Error(`V stanici ${this.meno(q.zac)} ${Math.abs(x.d.v) > 0.1 ? 'práve ide' : 'stojí'} vlak hráča ${x.meno} a iná voľná koľaj tu nie je. Počkaj, kým odíde, alebo si vyber inú misiu. Keď so svojím vlakom 3 minúty nič neurobí, koľaj sa ti uvoľní.`);
    }
  },
  stavVlaku(q) { const d = q.d; return Math.abs(d.v) > 0.1 ? 'ide' : d.zav ? 'preteky' : q.rezim === 'online' && !d.rob && (d.nec || 0) >= NECINNY ? (kupene(d) ? 'kupeny' : 'prazdny') : 'vodic'; },
  /** v stanici stojí iný hráč */
  vyObsadena(T, g) {
    const e = this.h.esc, y = this.vy, st = y.st, s0 = this.st[st], H = this.vStanici(st), znak = () => JSON.stringify(this.vStanici(st).map((q) => [q.id, this.stavVlaku(q), q.d.rus, q.d.voz.length])), z0 = znak(), POP = { ide: 'práve ide', preteky: 'ide preteky na čas', kupeny: 'nikto v ňom nie je, vlak je súkromný', prazdny: 'nikto v ňom nie je', vodic: 'vodič je v rušni' };
    const N = this.vyStanice(this.st.map((s, i) => ({ i, d: Math.hypot((s.lon - s0.lon) * 0.66, s.lat - s0.lat) })).filter((q) => !this.st[q.i].halt && this.volna(q.i)).sort((a, b) => a.d - b.d).slice(0, 4).map((q) => q.i), 'voľná');
    const V = H.map((q, v) => { const k = this.stavVlaku(q), n = q.d.voz.length, vl = (this.menoRusna(q.d.rus) || 'vlak') + (n ? ' + ' + (n === 1 ? '1 vozeň' : n + (n < 5 ? ' vozne' : ' vozňov')) : ''); return { v, id: 'h' + q.id, k, q, hl: 'Obsadená stanica', nazov: 'Vlak hráča ' + q.meno, pod: vl, zn: POP[k], ciel: -1, trasa: '', nie: k !== 'prazdny' && k !== 'vodic', tl: k === 'prazdny' ? 'Prevziať vlak' : 'Požiadať o prisadnutie',
      t: { ide: 'Vlak je v pohybe. Počkaj, kým odíde, alebo si vyber voľnú stanicu.', preteky: 'Počas pretekov sa prisadnúť nedá. Vyber si voľnú stanicu.', kupeny: 'Vlak má vozidlá, ktoré si hráč kúpil, preto sa prevziať nedá. Vyber si voľnú stanicu.', prazdny: 'Vodič od vlaku odišiel a už aspoň 3 minúty s ním nič nerobí. Prevezmeš ho tam, kde stojí. Misiu si potom vyberieš v ponuke Hrať online tlačidlom Misia pre môj vlak.', vodic: 'Vodičovi príde otázka s tvojím menom. Keď súhlasí, nastúpiš k nemu do rušňa a povezieš sa s ním.' }[k],
      riadky: [['Stanica', e(this.meno(st))], ['Vlak', e(vl)], ['Vodič', e(q.meno) + (k === 'vodic' ? ', je v rušni' : '')], ['Misia', k === 'prazdny' && q.d.misia ? 'rozrobená misia sa zruší bez odmeny' : ''], ['Odpoveď', k === 'vodic' ? 'bez nej žiadosť po 40 sekundách vyprší' : '']] }; });
    T.innerHTML = `<div class="cps"><button type="button" class="dvoj" data-inak>Začať tu na voľnej koľaji</button>${V.length ? '<div class="lab">V stanici stojí</div>' + V.map((q) => this.joRiadok(q)).join('') : ''}<div class="lab">Voľné stanice v okolí</div>${N.map((q) => this.joRiadok(q)).join('')}</div>`; T.querySelector('[data-inak]').onclick = () => { y.inak = st; this.vyKresli(this.vyKarta); }; let v = 0; const d0 = Math.max(0, V.findIndex((q) => !q.nie)); this.joJazdy(T, g, [...V, ...N], d0, (i) => { v = i; });
    g.onclick = () => { const q = V[v]; if (!q) return; if (q.k === 'prazdny') this.prevezmiHraca(g, q.q); else this.poziadaj(g, q.q); };
    clearInterval(this.tObs); const J = T.closest('.jo'), karta = this.vyKarta; this.tObs = setInterval(async () => { if (!J.isConnected || this.vyKarta !== karta || karta.parentNode.hidden) return clearInterval(this.tObs); if (this.ziadam) return; await this.sync(); if (J.isConnected && !this.ziadam && (this.volna(st) || znak() !== z0)) { clearInterval(this.tObs); const kr = J.dataset.krok; this.vyKresli(karta); this.joKrok(kr); } }, 4000); // stanica sa môže uvoľniť
  },
  async prevezmiHraca(g, q) {
    const card = this.vyKarta; try { this.pustiVlak(g); } catch (x) { return this.h.toast(this.h.esc(x.message), 'bad'); } g.disabled = true; try { const r = await this.api({ akcia: 'stanprevezmi', hrac: q.id }); if (this.h.S.havaria) this.h.koniecHavarie(); this.vyKarta = null; this.odtH = { id: q.id, t: performance.now() }; this.hraci = this.hraci.filter((x) => x.id !== q.id); card.innerHTML = `<h2>Vlak hráča ${this.h.esc(q.meno)}</h2><p>Presúvam ťa do vlaku…</p>`; card.parentNode.hidden = true; await this.h.vezmiVlak(r.d); } catch (x) { g.disabled = false; this.h.toast(this.h.esc(x.message), 'bad'); if (this.vyKarta === card) { await this.sync(); if (this.vyKarta === card) this.vyKresli(card); } else { card.parentNode.hidden = true; this.h.openMenu(); } }
  },
  async poziadaj(g, q) {
    const card = this.vyKarta, e = this.h.esc, m = q.meno, J = card.querySelector('.jo'), cena = J.querySelector('[data-o="cena"]'), zije = () => J.isConnected && this.vyKarta === card && !card.parentNode.hidden; let s = null; try { this.pustiVlak(g); } catch (x) { return this.h.toast(e(x.message), 'bad'); } g.disabled = true;
    try { const r = await this.api({ akcia: 'prisadni', hrac: q.id }), kon = Date.now() + r.ms; this.ziadam = q.id; g.textContent = 'Zrušiť žiadosť'; g.disabled = false; g.onclick = () => { g.disabled = true; s = 'zrus'; this.api({ akcia: 'prisadnizrus', hrac: q.id }).catch(() => {}); }; J.classList.add('jo-caka'); let i = 0; while (!s) { cena.innerHTML = `<small>Vodič ${e(m)} dostal otázku. Zostáva ${Math.max(0, Math.ceil((kon - Date.now()) / 1000))} s.</small>`; await new Promise((k) => setTimeout(k, 500)); if (!zije()) { this.api({ akcia: 'prisadnizrus', hrac: q.id }).catch(() => {}); return; } if (++i % 4) continue; const o = await this.api({ akcia: 'prisadnistav', hrac: q.id }).catch(() => ({ stav: 'caka' })); if (s) break; if (o.stav !== 'caka') s = o.stav; else if (Date.now() > kon + 6000) s = 'vyprsalo'; } } catch (x) { this.h.toast(e(x.message), 'bad'); } finally { this.ziadam = 0; J.classList.remove('jo-caka'); }
    if (s !== 'ano') { if (s) this.h.toast(s === 'zrus' ? 'Žiadosť je zrušená.' : s === 'nie' ? `<b>${e(m)}</b> teraz nikoho k sebe nevezme.` : `<b>${e(m)}</b> neodpovedal.`, s === 'zrus' ? '' : 'bad'); if (zije()) { await this.sync(); if (zije()) this.vyKresli(card); } return; }
    try { if (this.h.S.havaria) this.h.koniecHavarie(); this.vyKarta = null; card.innerHTML = `<h2>${e(m)} súhlasí</h2><p>Presúvam ťa k vlaku…</p>`; card.parentNode.hidden = true; await this.h.kVlaku(q); } catch (x) { this.h.toast(e(x.message), 'bad'); card.parentNode.hidden = true; this.h.openMenu(); }
  },
  /** otázka vodičovi; keď sa rozbehne alebo neodpovie, sama zmizne, aby mu nezakryla výhľad */
  otazkaPrisadnut(m) {
    const { S, radio, toast, esc } = this.h; let hotovo = 0, zrus = () => {}; const odp = (ano) => { if (hotovo) return; hotovo = 1; clearInterval(t); this.api({ akcia: 'prisadniodp', hrac: m.od, ano: ano ? 1 : 0 }).then(() => ano && toast(`<b>${esc(m.meno)}</b> o chvíľu nastúpi. Počkaj naňho.`, 'ok')).catch((x) => ano && toast(esc(x.message), 'bad')); }, moze = () => S.run && !S.sleduj && !S.havaria && Math.abs(S.v) < 0.05 && !(this.cp && this.cp.zav), t0 = performance.now();
    const t = setInterval(() => { if (hotovo) return; if (!moze()) { zrus(); odp(0); } else if (performance.now() - t0 > CAKA) { hotovo = 1; clearInterval(t); zrus(); } }, 500); if (!moze()) return odp(0); zrus = radio.prijmi(m.meno, 'Môžem si k tebe prisadnúť do vlaku?', () => odp(1), () => odp(0), ['Vziať do vlaku', 'Odmietnuť', 'Nastúp, kolega.', 'Teraz nie, kolega.']) || zrus;
  },
};
