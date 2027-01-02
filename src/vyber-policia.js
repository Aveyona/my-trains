// Hrať online ako policajt: služba v zvolenej stanici a päť policajných misií. Bez areálu Dopravného úradu je položka zamknutá a vedie do Môjho biznisu.
// Do služby sa nastupuje v ktorejkoľvek stanici alebo zastávke: vyberá sa poľom nad službou (zoznam, hľadanie, mapa) alebo ťuknutím na stanicu v mape vpravo.
// Prácu vedie src/policia.js, misie src/policia-misie.js. Odmeny a zámok určuje server.
import { suma } from './misie.js';
import { misieStanic } from './misie-stanic.js';
import { poleStanice } from './vyber-stanice.js';

const MISIE = /^hpol\d$/;
export const POLICIA_VYBER = {
  /** stanica najbližšie k policajtovi, ktorý je práve pešo v hre; -1 = nie je pešo */
  polPri() { const k = this.h.kde && this.h.kde(), S = this.st; if (!k || !k.p) return -1; let b = -1, m = 1e9; S.forEach((s, i) => { const d = Math.hypot((s.lon / 1e7 - k.p[0]) * 0.66, s.lat / 1e7 - k.p[1]); if (d < m) { m = d; b = i; } }); return b; },
  /** ťuknutie na stanicu v mape vpravo */
  polBod(i) { if (this.st[i] && this.st[i].rz !== 600 && i !== this.vy.st) this.vyStanica(i); },
  polPole() { const y = this.vy, pri = this.polPri(); this.stVyber({ nadpis: 'Kde nastúpiš do služby?', st: y.st, od: pri >= 0 ? pri : y.st, tl: 'Slúžiť tu', hotovo: (i) => this.vyStanica(i) }); },
  jePol() { return !!(this.h.pol && this.h.pol().ma); },
  vyPol(T, g) {
    const e = this.h.esc, y = this.vy, P = this.h.pol && this.h.pol(), ma = this.jePol(), D = P && P.D, E = (D && D.prac && D.prac.eur) || {}, L = misieStanic().filter((m) => MISIE.test(m.id)).sort((a, b) => a.id.localeCompare(b.id)), kup = (L.find((m) => m.kup) || {}).kup;
    { const pri = ma ? this.polPri() : -1; if (pri >= 0 && y.polPri !== pri) { y.polPri = pri; if (y.st !== pri) return this.vyStanica(pri); } else if (pri < 0) y.polPri = -1; } /* policajt pešo v hre: prvá sa ponúkne stanica, pri ktorej stojí */
    if (P && !D && !this.polCaka) { this.polCaka = 1; P.nacitaj().then(() => { this.polCaka = 0; if (this.vy && this.vy.typ === 'pol' && this.vyKarta && P.D) this.vyKresli(this.vyKarta); }); }
    const odm = [['Kontroly', `rušňovodič ${suma(E.vodic || 0)}, sprievodca ${suma(E.spr || 0)}, cestujúci ${suma(E.cest || 0)}`], ['Konflikt', suma(E.konf || 0)], ['Objasnená nehoda', suma(E.nehoda || 0)]], sluzba = ma
      ? { v: 0, hl: 'Policajt', nazov: 'Nastúpiť do služby v stanici ' + this.meno(y.st), pod: 'vlaky zadarmo, policajné auto', ciel: -1, p: [], tl: 'Nastúpiť do služby', t: 'Stojíš na nástupišti. Tlačidlo Polícia otvorí ponuku: kontroly, konflikty, policajné auto a nehody na trati.', tab: [['Auto', 'do 350 km/h'], ['Lístok', 'netreba']], riadky: odm }
      : { v: 0, hl: 'Policajt', nazov: 'Najprv kúp Dopravný úrad', pod: 'areál v Bratislave', ciel: -1, p: [], tl: kup ? `Kúpiť za ${suma(kup[2])}` : 'Zamknuté', t: 'Policajtom sa stane majiteľ areálu Dopravného úradu. Cestuje zadarmo, kontroluje posádky, rieši konflikty a vyšetruje nehody.', riadky: odm };
    const M = L.map((m, i) => ({ v: i + 1, m, hl: 'Policajná misia', nazov: m.n, pod: m.st + (m.hraci > 1 ? ', dvaja hráči' : ''), ciel: -1, p: [], eur: suma(m.eur[0]), zam: m.ok ? '' : m.pod || 'Zatiaľ zamknutá.', zn: m.hot ? 'splnená' : '', t: m.t, tl: !m.ok ? 'Zamknuté' : m.hraci > 1 ? 'Ukázať v Príbehoch staníc' : 'Začať misiu', riadky: [['Hráči', String(m.hraci)], ['Opakovanie', 'raz za deň']] })), J = [sluzba, ...M];
    T.innerHTML = `<div class="cps"><div class="lab">${ma ? 'Služba' : 'Policajt je zatiaľ zamknutý'}</div>${ma ? poleStanice('Stanica služby', this.meno(y.st), e, 'pol') + '<p class="polst">Slúžiť môžeš v každej stanici aj zastávke. Vyber ju tu alebo ťukni na stanicu v mape.</p>' : ''}${this.joRiadok(sluzba)}${M.length ? `<div class="lab">Policajné misie</div>${M.map((q) => this.joRiadok(q)).join('')}` : ''}</div>`; let v = 0; this.joJazdy(T, g, J, 0, (n) => { v = n; }); { const b = T.querySelector('[data-stv]'); if (b) b.onclick = () => this.polPole(); }
    g.onclick = () => {
      const q = J.find((x) => x.v === v); if (!q) return; if (!v && !ma) return kup && this.h.kupMisie(kup); if (!v) return this.polIde((m) => this.h.polCest(m), g); if (!q.m.ok) return q.m.kup && this.h.kupMisie(q.m.kup); if (q.m.hraci > 1) { y.typ = 'pribehy'; return this.vyKresli(this.vyKarta); } return this.polStart(q.m.id, g);
    };
  },
  /** zavrie ponuku a spustí f(stanica) */
  async polIde(f, g) { const card = this.vyKarta, st = this.vy.st; if (this.h.spol && this.h.spol.d) return this.h.toast('Najprv dokonči spoločnú misiu.', 'bad'); try { this.pustiVlak(g); } catch (x) { return this.h.toast(this.h.esc(x.message), 'bad'); } this.vyKarta = null; card.innerHTML = '<h2>Policajt</h2><p>Nastupuješ do služby…</p>'; card.parentNode.hidden = true; try { await f(st); } catch (x) { this.h.toast(this.h.esc(x.message), 'bad'); } if (!this.h.S.run) this.h.openMenu(); },
  polStart(id, g) { return this.polIde(() => this.h.polM().start(id), g); },
};
