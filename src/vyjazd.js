// Výjazd s rušňom z depa vo voľnej jazde: na stránke Hrať sa vyberie depo a vozne, rušeň začne v hale a vozne čakajú na voľnej koľaji v najbližšej stanici. Riadok „Teraz“ vedie k nim krok za krokom a stavia výhybky.
// Výpočty sú vo vyjazd-cesta.js. Vozne sú len v tejto jazde, na server sa neposielajú a iným vlakom neprekážajú.
import { DEPA_STAVBY } from './modely/stavby/depa.js';
import { posunDielu } from './dvojica.js';
import { smie, rozchod } from './uzke.js';
import { BEZ_VYJAZDU, naplanuj, zaznamVoznov, hladaj, pravidla, naTrat } from './vyjazd-cesta.js';

const DOSAH = 6, vozni = (n) => (n === 1 ? '1 vozeň' : n < 5 ? n + ' vozne' : n + ' vozňov');

export class Vyjazd {
  /** h = { app, S, net, vlak, spr, tocne, store, esc, dist, touch, celo, model(), spec(), sup(), smieTahat, hlavna(e), hotovo(): načítaný grafikon, obsad(): odstavené vlaky, nap(): napätia rušňa alebo null, trasa(), rucna(), kl, toast, koniec(), kupene(): { zamok, moje: [meno depa] } kúpené depá } */
  constructor(h) {
    this.h = h; this.volba = null; this.akt = null; this.t = 0; this.pam = null; this.haly = new Set(DEPA_STAVBY.flatMap((m) => m.hrany)); this.el = document.createElement('div'); this.el.className = 'mt-ud mt-vyz'; this.el.hidden = true; h.app.append(this.el); this.H = '';
    this.el.onclick = (e) => { if (e.target.closest('[data-x]')) { this.koniec(); h.toast('Návod je skončený.' + (h.spr.M.size ? ' Vozne ostali v stanici, pripojiť si ich môžeš aj neskôr.' : '')); } };
  }
  /** depá, z ktorých sa s vozidlom dá vyjsť: [{ i, st, meno }] podľa abecedy */
  zoznam(m = this.h.model()) {
    const { net } = this.h, k = rozchod(m); if (this.zz && this.zk === k) return this.zz; const o = []; DEPA_STAVBY.forEach((d, i) => { if (d.druh !== 'depo' || BEZ_VYJAZDU.has(d.p.join())) return; const st = net.stations.findIndex((s) => s.name === d.stanica); if (st >= 0 && smie(m, net.stations[st])) o.push({ i, st, meno: d.meno, vl: d.meno }); });
    const P = {}; for (const q of o) (P[q.meno] = P[q.meno] || []).push(q); for (const L of Object.values(P)) if (L.length > 1) L.forEach((q, j) => { q.meno += ', hala ' + (j + 1); }); this.zk = k; return (this.zz = o.sort((a, b) => a.meno.localeCompare(b.meno, 'sk', { numeric: true })));
  }
  /** smie hráč začať v tomto depe: kúpil ho, alebo správca zámok vypol (includes/rdepa.php) */
  ma(q) { const c = this.h.kupene(); return !c || !c.zamok || c.moje.includes(q.vl); }
  get depo() { return this.volba && this.zoznam().find((q) => q.i === this.volba.i && this.ma(q)); }
  /** predvolené depo: naposledy použité, inak najbližšie k stanici st; len = iba depo s týmto menom (d.meno). Vráti depo alebo null, keď pre rozchod vozidla žiadne nie je alebo ho hráč nemá */
  zapni(st, len) { const L = this.zoznam().filter((q) => this.ma(q) && (!len || q.vl === len)), i = this.h.store.get('vydepo', -1), s = this.h.net.stations[st], d = (q) => { const o = this.h.net.stations[q.st]; return Math.hypot((o.lon - s.lon) * 0.66, o.lat - s.lat); }; const q = L.find((x) => x.i === i) || L.slice().sort((a, b) => d(a) - d(b))[0]; this.volba = q ? { i: q.i } : null; return q || null; }
  vyber(i) { if (!this.zoznam().some((q) => q.i === i && this.ma(q))) return this.depo; this.volba = { i }; this.h.store.set('vydepo', i); return this.depo; }
  rozmery() { const s = this.h.spec(), p = posunDielu(s); return { L: s.len + p, b: s.bogie + p / 2 }; }
  pravidla() { return { hlavna: this.h.hlavna, obsad: new Set(this.h.obsad().map((q) => q[0])), haly: this.haly, nap: this.h.nap(), rz: rozchod(this.h.model()) }; }
  /** z vybraného depa sa vychádza len s rušňom */
  get lenRusen() { const d = this.depo; return !!d && DEPA_STAVBY[d.i].lr; }
  /** vozne vybranej súpravy, ktoré rušeň utiahne */
  vozne() { const s = this.h.sup(); return s && !this.lenRusen && this.h.smieTahat(this.h.model().id, s.voz) ? s.voz : []; }
  /** kde bude stáť rušeň a kde vozne; null = koľaje sa ešte načítavajú, false = z tohto depa to s týmto vozidlom nejde */
  plan() {
    const q = this.depo, { net } = this.h; if (!q || !net.raw) return null; const m = DEPA_STAVBY[q.i]; if (m.hrany.some((e) => !net.edges[e])) return null;
    const V = this.vozne(), k = [q.i, this.h.model().id, V.join(), net.gen, net.list.length, this.h.hotovo(), this.h.obsad().length].join('|'); if (this.pam && this.pam.k === k) return this.pam.q;
    const stav = new Map(net.state); net.state.clear(); const r = naplanuj(net, m, { ...this.rozmery(), n: V.length, D: (n) => this.h.spr.dlzka(V.slice(0, n)) }, this.pravidla()); net.state = stav; this.pam = { k, q: r || false }; return this.pam.q;
  }
  /** poloha rušňa v hale pre stanicu si alebo null */
  miesto(si) { const d = this.depo; if (!d || d.st !== si) return null; const p = this.plan(); return p ? { e: p.e, s: p.s, d: p.d } : null; }
  /** obsah výberu na stránke Hrať; S = súpravy na výber (HTML), v = vybraná súprava */
  html(S) {
    const { esc, net } = this.h, V = this.vozne(), p = this.plan(), st = p && p.voz ? esc(net.stations[p.voz.st].name) : '';
    const t = p === null ? 'Načítavam koľaje okolo depa…' : !p ? 'Z tejto haly sa s týmto rušňom vyjsť nedá, vyber iné depo.' : this.lenRusen ? 'Toto depo je len pre rušne, vyjdeš z neho bez vozňov. Pripojiť si ich môžeš cestou v stanici.' : !V.length ? 'Rušeň vyjde z haly sám. Pripojiť môžeš hociktoré vozne, ktoré cestou stretneš.' : !p.n ? 'V okolí nie je voľná koľaj, na ktorú by sa vozne zmestili. Rušeň vyrazí bez nich.' : `Do haly sa zmestí len rušeň. ${p.n < V.length ? `Celý vlak sa na voľnú koľaj nezmestí, v stanici <b>${st}</b> ťa počká ${vozni(p.n)}.` : `Vozne (${V.length}) ťa počkajú v stanici <b>${st}</b>.`} Hra ťa k nim dovedie krok za krokom.`;
    return `<div class="vh"><b>Výjazd z depa</b><button type="button" data-vy="x">Začať radšej v stanici</button></div><label>Depo<select data-vy="d">${this.zoznam().filter((q) => this.ma(q)).map((q) => `<option value="${q.i}"${q.i === this.volba.i ? ' selected' : ''}>${esc(q.meno)}</option>`).join('')}</select></label>${this.lenRusen ? '' : `<label>Vozne<select data-vy="v">${S}</select></label>`}<p>${t}</p>`;
  }

  // ---------------------------------------------------------------- jazda
  /** rušeň už stojí v hale a jazda sa začala: vozne na svoje miesto */
  start() {
    const p = this.plan(), h = this.h, { spr, net } = h; this.koniec(); if (!p) return; const V = this.vozne().slice(0, p.n); for (const u of p.t.U) for (const [e] of u.E) spr.bral.add(e); spr.bral.add(p.e); if (p.toc) h.tocne.obnov(p.toc); if (p.zly) h.S.napVsade = 1;
    let id = null; if (p.voz) { id = 'm' + ++spr.n; const j = zaznamVoznov(net, p.voz, V); if (h.sup().prazdne) j.nl = '0'.repeat(V.length); if (spr.postav(id, j)) { spr.nech = true; spr.plny = V.length; const o = spr.M.get(id); o.j = spr.zapis(o); } else id = null; }
    this.akt = { id, st: id ? p.voz.st : -1, n: id ? p.n : 0, d0: h.S.dist }; this.t = 1;
  }
  koniec() { this.akt = null; this.L = null; this.ukaz(''); }
  uloz() { return this.akt && { ...this.akt }; }
  obnov(j) { this.akt = j && typeof j === 'object' ? j : null; if (this.akt && this.akt.id) { const o = this.h.spr.vsetky.find((q) => String(q.id)[0] === 'm'); if (o) this.akt.id = o.id; else this.akt = null; } this.t = 1; }
  /** výhybky teraz stavia výjazd, voľná jazda ich nechá tak */
  get vedie() { return !!this.akt && !this.h.trasa(); }
  /** rušeň je ešte v hale */
  get vHale() { return !!this.akt && Math.abs(this.h.S.dist - this.akt.d0) < 45; }
  ukaz(t) { if (t === this.H) return; this.H = t; this.el.hidden = !t; this.el.innerHTML = t; }
  /** cesta od rušňa k vozňom (alebo na hlavnú trať) */
  cesta() {
    const { net, celo, spr } = this.h, a = this.akt, F = celo(1), B = celo(-1), L = this.rozmery().L, P = pravidla(net, this.pravidla()), Z = [{ e: F.l.e, s: F.l.s, d: F.l.d, sg: 1 }, { e: B.l.e, s: B.l.s, d: -B.l.d, sg: -1 }];
    if (!a.id) return hladaj(net, Z, L, naTrat(net, P.zakaz), P); const o = spr.M.get(a.id), K = spr.konce(o), S = new Set(o.P.map((p) => p.e)); for (const q of K) S.delete(q.l.e); const cez = P.zakaz; P.zakaz = (e) => cez(e) || S.has(e);
    return hladaj(net, Z, L, (e, dir, od) => { let n = null; for (const q of K) { const d = (q.l.s - od) * dir; if (q.l.e === e && d >= -0.01 && (!n || d < n.x)) n = { x: d, d: Math.max(0, d - q.over - F.over) }; } return n; }, P);
  }
  krok(dt) {
    const a = this.akt, { S, spr, vlak, net } = this.h; if (!a) return; if (!S.run || S.havaria || S.sleduj) return this.ukaz(''); if ((this.t += dt) < 0.4) return; this.t = 0;
    if (a.id && vlak.voz.length) { this.koniec(); this.h.koniec(); return; } if (a.id && !spr.M.has(a.id)) return this.koniec();
    if (!a.id && Math.abs(S.dist - a.d0) > 60 && [S.front, S.rear].every((l) => net.edges[l.e].main)) { this.koniec(); this.h.toast('Si na trati. Vyber si cieľ alebo jazdi, kam chceš.', 'ok'); this.h.koniec(); return; }
    if (S.start || this.h.trasa() || vlak.car) return this.ukaz(''); const c = this.cesta(); if (c && !this.h.rucna()) for (const [k, i] of c.U[0].sw) net.state.set(k, i); this.L = c; this.kresli(c);
  }
  kresli(c) {
    const { S, dist, esc, net, touch, kl } = this.h, a = this.akt, st = a.id ? esc(net.stations[a.st].name) : '', K = (id) => kl.prve(id), stoji = Math.abs(S.v) < 0.05, tl = (id, t) => (touch ? `tlačidlom <b>${t}</b>` : `klávesom <b>${K(id)}</b>`);
    let teraz, potom = ''; if (!c) teraz = a.id ? `Príď k vozňom v stanici <b>${st}</b>. Výhybky pred sebou prestavíš ${touch ? 'šípkami pri výhybke' : `klávesmi <b>${K('vyhL')}</b> a <b>${K('vyhP')}</b>`}.` : 'Vyjdi na hlavnú trať.';
    else {
      const u = c.U[0], posl = c.U.length === 1, m = Math.max(0, u.m), pri = a.id && posl && m <= DOSAH, sm = u.sg > 0 ? 'vpred' : 'vzad'; const co = posl ? (a.id ? 'k vozňom' : 'na hlavnú trať') : '';
      if (pri && stoji) teraz = `Pripoj vozne ${tl('spriahlo', 'Vozne')}.`; else if (pri) teraz = 'Zastav, vozne máš tesne pred sebou.';
      else if (S.rev !== u.sg) teraz = stoji ? `Prepni smer na <b>${sm}</b> ${tl('rev', 'Smer')}.` : 'Zastav, ďalej pôjdeš opačným smerom.';
      else if (stoji && this.vHale) teraz = `Odbrzdi, pridaj trochu ťahu a pomaly vyjdi z haly ${sm}. ${posl ? `${a.id ? 'K vozňom' : 'Na hlavnú trať'} je to ${dist(m)}.` : `Zastavíš o ${dist(m)}, za výhybkou.`}`;
      else teraz = posl ? `Choď ${sm} ${co}, ešte <b>${dist(m)}</b>.${a.id && m < 150 ? ' Najviac 5 km/h.' : ''}` : m < 4 ? 'Zastav, celý rušeň je za výhybkou.' : `Choď ${sm} ešte <b>${dist(m)}</b>, kým celý rušeň neprejde za výhybku. Potom zastav.`;
      potom = pri ? 'vyberieš si cieľ a môžeš ísť.' : posl ? (a.id ? 'zastavíš do 6 metrov od vozňov a pripojíš ich.' : 'vyberieš si cieľ jazdy.') : `prepneš smer a pôjdeš ${c.U[1].sg > 0 ? 'vpred' : 'vzad'}. Výhybky sa prestavia samy.`;
    }
    const d = c ? c.U.reduce((s, u) => s + u.m, 0) : 0; this.ukaz(`<div class="hl"><b>${a.id ? 'Vozne čakajú: ' + st : 'Výjazd z depa'}</b><span>${c ? dist(d) : ''}</span></div><p><b>Teraz:</b> ${teraz}</p>${potom ? `<p class="po">Potom: ${potom}</p>` : ''}<div class="tl"><button type="button" data-x>Skončiť návod</button></div>`);
  }
}
