// Hráč ako sprievodca: kontroluje lístky, ohlasuje stanice, dáva pokyn na odchod a problém nahlási rušňovodičovi.
// Rušňovodič automatiky odpovie sám, hráčovi príde otázka do vysielačky (správy sprhlas a sprodp). Prácu a odmenu overuje server (includes/sprievodca.php).
import { nahoda } from './modely/vagony/ludia.js';
import { HODNOSTI, NOVE, uloha } from './sprievodca-ulohy.js';

const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }, DEN = 864e5, den = (t) => { const d = new Date(t); return d.getDate() + '. ' + (d.getMonth() + 1) + '. ' + d.getFullYear(); };
const PRVA = /^(A|AP|APE|AMP|APZ)$/, KOLKO = 8; // koľko lístkov v jednom vozni stačí skontrolovať
/** druhy chýb: čo povie cestujúci a čo je zle */
export const CHYBY = {
  den: { n: 'Cestujúci má lístok na iný deň', v: ['Naozaj? Kupoval som ho cez telefón.', 'Ja som myslel, že platí celý týždeň.'] },
  trasa: { n: 'Cestujúci má lístok, ktorý na tomto úseku už neplatí', v: ['Ja som zaspal! To už sme za ňou?', 'Myslel som, že je to až ďalšia.'] },
  preukaz: { n: 'Cestujúci má zľavu, ale nemá na ňu preukaz', v: ['Preukaz mám doma na stole.', 'Vyzerám staršie, ale fakt som študent.'] },
  trieda: { n: 'Cestujúci sedí v 1. triede s lístkom do 2. triedy', v: ['Tu boli mäkšie sedadlá.', 'Nevšimol som si to číslo na dverách.'] },
  bez: { n: 'Cestujúci nemá lístok', v: ['Automat mi vrátil mince.', 'Pokladňa bola zatvorená.', 'Vystupujem hneď na ďalšej, naozaj.'] },
};
/** lístok cestujúceho, stály pre jeho sedadlo a vlak; c = { trasa, presli: [názvy], z }, prva = vozeň 1. triedy, dnes = čas */
export function listok(kluc, c, ciel, prva, dnes) {
  const r = nahoda(hash(kluc)), u = r(), druh = r(), presli = c.presli || [], z = presli.length ? presli[r() * presli.length | 0] : c.z || 'východzia stanica', L = { z, do: ciel || 'konečná', den: den(dnes), trieda: prva ? 1 : 2, zlava: r() < 0.4 ? ['študent', 'dôchodca', 'dieťa a mládež'][r() * 3 | 0] : '', preukaz: true, chyba: '' };
  if (u < 0.18) { let ch = druh < 0.24 ? 'bez' : druh < 0.48 ? 'den' : druh < 0.72 ? 'preukaz' : prva ? 'trieda' : 'trasa'; if (ch === 'trasa' && presli.length < 2) ch = 'den'; L.chyba = ch; if (ch === 'den') L.den = den(dnes + (r() < 0.5 ? -DEN : DEN * (1 + (r() * 6 | 0)))); if (ch === 'preukaz') { L.zlava = L.zlava || 'študent'; L.preukaz = false; } if (ch === 'trieda') L.trieda = 2; if (ch === 'trasa') { const i = 1 + (r() * (presli.length - 1) | 0); L.z = presli[i - 1]; L.do = presli[i]; } } return L;
}

export class SprievodcaHra {
  /** h = { S, volby, vagon, rozh, esc, toast, snd, ctx() → { trasa, presli, z, dalsia, s = sekundy do stanice, vStanici, odchod = čas odchodu alebo 0, st }, radio(kto, text), posli(typ, text) = správa rušňovodičovi, ktorý je hráč, ai() = vlak vedie automatika, api(telo), hlas(st) = vlakový rozhlas, vystup(), touch, odchody(st, od, do) } */
  /** a k tomu pre spoločné misie: bez() = pomocník, ktorý popri svojej práci len kontroluje lístky, pomlis() = zapíše mu správny lístok, pohyb(z, f) = postava sa skloní k cestujúcemu a potom f, ponuka(f) = čo spraví kláves E */
  constructor(h) { this.h = h; this.P = null; this.t = 0; }
  get on() { return !!this.P && (this.P.bez ? this.h.bez() : !!this.h.S.vezie && this.h.S.vezie.rola === 'sprievodca'); }
  /** vlak, v ktorom hráč kontroluje lístky */
  get vl() { return this.h.S.vezie ? this.h.S.vezie.k : 'h' + this.h.S.sleduj; }
  zacni() {
    this.P = { ok: 0, zle: 0, stan: 0, ul: 0, hodn: 0, tU: this.t + 45, hl: '', odch: '', voz: new Map(), pr: [], od: Date.now() }; this.h.api({ akcia: 'sprstart', vlak: this.h.S.vezie.k }).then((r) => { if (!this.P) return; this.P.srv = r.id || 1; this.P.hodn = r.hodn || 0; if (r.hodn !== undefined) this.h.toast(`Si sprievodca tohto vlaku, hodnosť <b>${HODNOSTI[r.hodn]}</b>.${this.doDalsej(r)}`); }).catch((e) => { this.h.toast(this.h.esc(e.message), 'bad'); if (e.status === 409 && this.P && this.h.von) { this.P = null; this.h.von(this.h.esc(e.message)); } /* server vlak odmietol, napríklad nevozí cestujúcich */ });
    this.h.toast('Si sprievodca tohto vlaku. Choď k cestujúcemu a ' + (this.h.touch ? 'ťukni na tlačidlo v paneli' : 'stlač E') + ', skontroluješ mu lístok. Čo máš robiť, píše panel hore.');
  }
  doDalsej(r) { return r.dalsia ? ` Do hodnosti ${HODNOSTI[r.hodn + 1]} ti chýba ${r.dalsia - r.body} b.` : ''; }
  /** koniec práce: server spočíta odmenu */
  async koniec() {
    this.h.ponuka(null); const P = this.P; this.P = null; this.lis = null; this.h.volby.ukaz('sprievodca', null); if (!P || !P.srv || !(P.ok + P.stan + P.ul)) return; try { const r = await this.h.api({ akcia: 'sprkoniec', ok: P.ok, zle: P.zle, stan: P.stan, ul: P.ul }); this.h.toast(`<b>Služba sprievodcu sa skončila.</b> Správne lístky: ${P.ok}, chyby: ${P.zle}, stanice: ${P.stan}${P.ul ? `, vybavené prosby: ${P.ul}` : ''}. Odmena: <b>${r.eur} €</b> a ${r.xp} XP.${r.nova ? ` <b>Povýšenie: ${HODNOSTI[r.hodn]}!</b> ${NOVE[r.hodn]}` : r.hodn !== undefined ? this.doDalsej(r) : ''}`, 'ok'); } catch (e) { this.h.toast(this.h.esc(e.message), 'bad'); }
  }
  // ------------------------------------------------ lístky
  /** ďalšia možnosť v rozhovore s cestujúcim */
  moznosti(o) { return this.on && !o.q.skontr ? [{ t: 'Váš lístok, prosím', main: 1, f: () => this.ukazListok(o) }] : []; }
  ukazListok(o) {
    const V = this.h.vagon, c = this.h.ctx(), id = V.K && V.K.v ? V.K.v.t.m.zaklad || V.K.v.t.m.id : '', q = o.q, C = this.h.rozh.ciel(q, c), L = q.listok || (q.listok = listok(`${this.vl}:${den(Date.now())}:${V.K.i ?? V.K.sek}:${o.k}`, c, C && C.nazov, PRVA.test(id), Date.now())); this.h.rozh.koniec(); this.lis = { o, L, q, W: V.W }; const e = this.h.esc, dnu = L.chyba === 'bez';
    this.kresliL(dnu ? '<i>Cestujúci hľadá po vreckách a lístok nenachádza.</i>' : `<span class="lis"><b>${e(L.z)} – ${e(L.do)}</b><br>Platí: ${L.den}, ${L.trieda}. trieda<br>${L.zlava ? `Zľava: ${L.zlava}, preukaz ${L.preukaz ? 'ukázal' : '<b>nemá</b>'}` : 'Plné cestovné'}</span><small>Dnes je ${den(Date.now())}, vozeň ${PRVA.test(id) ? 1 : 2}. triedy, ďalšia stanica ${e(c.dalsia || 'konečná')}.</small>`,
      dnu ? [['Nemá platný lístok', () => this.rozhodni(0)]] : [['V poriadku', () => this.rozhodni(1)], ['Neplatí', () => this.rozhodni(0)]]);
  }
  kresliL(text, V, n = 'Kontrola lístka') { this.lis.t = this.t; this.h.volby.ukaz('sprievodca', { nadpis: n, text, volby: V.map(([t, f]) => ({ t, f })) }); }
  rozhodni(plati) {
    const { L, q, o } = this.lis, P = this.P, dobre = plati === (L.chyba ? 0 : 1), ch = CHYBY[L.chyba], e = this.h.esc; q.skontr = 1; const k = this.voz(); k.n++; if (dobre) { P.ok++; if (P.bez) this.h.pomlis(); else this.h.dv().listky(P.ok); } else P.zle++;
    if (plati) { this.lis = null; this.h.snd.beep(dobre ? 990 : 300, 0.12); this.h.toast(dobre ? '<b>Cestujúci:</b> Ďakujem, pekný deň.' : `Toto si prehliadol: <b>${e(ch.n)}</b>.`, dobre ? '' : 'bad'); return this.panel(1); }
    if (!ch) { this.lis = null; this.h.toast('<b>Cestujúci:</b> Prečo? Veď je v poriadku! Lístok platil, ospravedlň sa mu.', 'bad'); return this.panel(1); }
    this.kresliL(`<b>${e(ch.n)}.</b><br>„${e(ch.v[Math.random() * ch.v.length | 0])}“`, [['Predať nový lístok', () => this.predaj(o)], ['Nahlásiť rušňovodičovi', () => this.nahlas(o, ch)]]);
  }
  predaj(o) { const zaplati = (o.q.s % 10) < 7, ch = CHYBY[this.lis.L.chyba]; if (zaplati) { this.lis = null; this.h.toast('<b>Cestujúci:</b> Dobre, zaplatím. Ďakujem, že ste ma nenechali vystúpiť.', 'ok'); return this.panel(1); } this.kresliL('„Nemám peniaze a platiť nebudem.“<br>Teraz to musí vedieť rušňovodič.', [['Nahlásiť rušňovodičovi', () => this.nahlas(o, ch)]]); }
  /** problém ide rušňovodičovi; hráč sa rozhodne sám, automatika odpovie po chvíli */
  nahlas(o, ch) {
    const c = this.h.ctx(), W = this.lis.W, p = { k: o.k, W, t: this.t, st: '', stav: 'caka' }; this.lis = null; this.P.pr.push(p); const kde = c.dalsia ? 'V stanici ' + c.dalsia : 'V konečnej stanici', t = `Tu sprievodca, vozeň ${this.h.vagon.K.i || 1}. ${ch.n} a nechce zaplatiť. Potrebujem, aby ste v najbližšej stanici počkali na hliadku.`; this.h.radio('Ty', t);
    if (this.h.ai()) setTimeout(() => { if (this.P && this.P.pr.includes(p)) { this.h.radio('Rušňovodič', `Rozumiem. ${kde} počkám, kým vystúpi, a hliadka ho prevezme na nástupišti.`); this.odpoved(p, 1); } }, 2600); else this.h.posli('sprhlas', t); this.panel(1);
  }
  odpoved(p, ano) { p.stav = ano ? 'vystupi' : 'necha'; if (ano) this.h.toast('Rušňovodič o tom vie. Cestujúci v najbližšej stanici vystúpi.', 'ok'); }
  /** odpoveď rušňovodiča, ktorý je hráč */
  sprava(m) { if (m.typ !== 'sprodp' || !this.P) return; const p = this.P.pr.find((q) => q.stav === 'caka'); this.h.radio(m.meno, m.text); if (p) this.odpoved(p, m.ciel === 1); }
  // ------------------------------------------------ prosby cestujúcich, od hodnosti Sprievodca
  /** občas sa niekto v tomto vozni prihlási; P.u = { k, W, u, t } */
  prosba(c) {
    const P = this.P, V = this.h.vagon; if (P.u) { if (P.u.W !== V.W || !V.kdeJe(V.W, P.u.k) || V.skr.has(P.u.k) || this.t - P.u.t > 150) { P.u = null; P.tU = this.t + 40; } return; }
    if (!P.hodn || this.t < P.tU || !V.W || !V.K || c.vStanici || c.s < 130) return; const L = V.sediaci().filter((k) => !V.spi(k)); P.tU = this.t + 20; if (!L.length) return;
    const u = uloha(P.hodn, { trasa: c.trasa || [], presli: c.presli, z: c.z, teraz: Date.now(), esc: this.h.esc, voz: V.K.i || 1, odchody: this.h.odchody }, Math.random, P.bola); if (!u) return; L.sort((a, b) => Math.abs(V.lu.sedia[a].z - V.K.z) - Math.abs(V.lu.sedia[b].z - V.K.z)); P.u = { k: L[Math.min(L.length - 1, Math.random() * 6 | 0)], W: V.W, u, t: this.t }; P.bola = u.druh; this.h.snd.beep(740, 0.15);
  }
  vypocuj() { const { u, W } = this.P.u; this.h.rozh.koniec(); this.lis = { W, ul: 1 }; this.kresliL(u.text, [...u.v.map(([t, ok]) => [t, () => this.vybav(ok)]), ...(u.poriadok ? [['Pozrieť poriadok', () => this.kresliL(u.poriadok, [['Späť k otázke', () => this.vypocuj()]], 'Cestovný poriadok')]] : [])], u.n); }
  vybav(ok) { const P = this.P, { u } = P.u; P.u = null; P.tU = this.t + 80 + Math.random() * 60; this.lis = null; if (ok) { P.ul++; if (u.radio) { this.h.radio('Ty', u.radio); setTimeout(() => { if (this.P === P) this.h.radio('Výpravca', 'Rozumiem, dám prípoju vedieť.'); }, 2400); } } else P.zle++; this.h.snd.beep(ok ? 990 : 300, 0.12); this.h.toast(ok ? `<b>Cestujúci:</b> ${u.dobre}` : `To nebolo správne. ${u.zle}`, ok ? 'ok' : 'bad'); this.panel(1); }
  // ------------------------------------------------ vlak
  voz() { const W = this.h.vagon.W, M = this.P.voz; let k = M.get(W); if (!k) M.set(W, (k = { n: 0 })); return k; }
  /** najbližší neskontrolovaný cestujúci na dosah */
  najblizsi() { const V = this.h.vagon, K = V.K; if (!K || !V.W || !V.lu) return -1; let n = -1, m = 1.7; for (const k of V.sediaci()) { const s = V.lu.sedia[k], d = Math.hypot(s.x - K.x, s.z - K.z); if (d >= m || (K.V && K.V.vys != null && Math.abs(s.y - K.V.vys) > 0.6)) continue; const M = this.h.rozh.pam.get(V.W), q = M && M.get(k); if (q && q.skontr) continue; m = d; n = k; } return n; }
  panel() {
    if (!this.on) { if (this.P) this.koniec(); return; } if (this.lis) { if (this.t - this.lis.t > 60 || this.lis.W !== this.h.vagon.W) this.lis = null; else return; }
    const P = this.P, V = this.h.vagon, c = this.h.ctx(), e = this.h.esc, L = []; let teraz; const kl = c.id, k = V.W ? this.voz() : null, vsetci = V.W ? V.sediaci().length : 0, treba = Math.min(KOLKO, vsetci), n = this.najblizsi();
    if (n >= 0) L.push({ t: 'Skontrolovať lístok', main: 1, f: () => this.h.pohyb(V.lu.sedia[n].z, () => { const vz = V.lu.vz[n]; if (this.on && V.W && vz) this.ukazListok({ q: this.h.rozh.clovek(V.W, n, vz, `${this.vl}:${V.K.i ?? V.K.sek}:${n}`, vz.co), k: n }); }) });
    if (P.bez) { this.h.ponuka(n >= 0 ? L[0].f : null); return this.h.volby.ukaz('sprievodca', k && treba ? { nadpis: 'Kontrola lístkov', pod: `správne ${P.ok}, chyby ${P.zle}`, text: k.n < treba ? `Kým nemáš inú prácu, skontroluj lístky v tomto vozni: ${k.n} z ${treba}.${n >= 0 ? '' : ' Pristúp k niekomu, kto sedí.'}` : 'Lístky v tomto vozni sú hotové, prejdi do ďalšieho.', volby: L } : null); }
    if (c.vStanici) { if (P.odch !== kl && c.odchod) { const s = Math.round((c.odchod - Date.now()) / 1000); if (s <= 25) { teraz = 'Dvere sú voľné, daj pokyn na odchod.'; L.unshift({ t: 'Pokyn na odchod', main: 1, f: () => { P.odch = kl; P.stan++; if (this.h.dv().d && c.st >= 0) this.h.dvOdchod(c.st); this.h.snd.beep(1700, 0.5); this.h.radio('Ty', 'Tu sprievodca, súhlas na odchod.'); this.panel(1); } }); } else teraz = `Stojíme v stanici, ľudia nastupujú. Pokyn na odchod dáš o ${s - 25} s.`; } for (const p of P.pr) if (p.stav === 'vystupi' && p.W === V.W && V.obs && V.obs.has(p.k) && !V.skr.has(p.k)) { p.stav = 'hotovo'; const q = V.vstan(p.k, 'kdveram'); if (q) q.do = V.t + 900; } }
    else if (c.s < 110 && c.dalsia && P.hl !== kl) { teraz = `Blíži sa stanica ${e(c.dalsia)}, ohlás ju.`; L.unshift({ t: 'Ohlásiť stanicu', main: 1, f: () => { P.hl = kl; P.stan++; this.h.hlas(c.st, c.dalsia); this.panel(1); } }); }
    this.prosba(c); if (P.u && !c.vStanici) { const p = V.kdeJe(V.W, P.u.k), d = p ? p[1] - V.K.z : 0, tu = p && Math.hypot(p[0] - V.K.x, d) < 1.6; if (tu) L.unshift({ t: 'Vypočuť cestujúceho', main: 1, f: () => this.vypocuj() }); if (!teraz) teraz = tu ? 'Cestujúci od teba niečo potrebuje, vypočuj ho.' : `Cestujúci ťa volá. Prejdi ${Math.max(1, Math.round(Math.abs(d)))} m ${d > 0 ? 'dozadu' : 'dopredu'}.`; }
    if (!teraz) teraz = !k ? 'Choď medzi cestujúcich.' : k.n < treba ? `Skontroluj lístky v tomto vozni: ${k.n} z ${treba}. ${n >= 0 ? '' : 'Pristúp k niekomu, kto sedí.'}` : 'Tento vozeň je hotový, prejdi do ďalšieho.';
    const u = this.h.dv().sprievodca(); if (u) { teraz = u.moj ? this.h.esc(u.teraz) : `${teraz} <small>${u.teraz}</small>`; L.unshift(...u.volby); }
    if (c.vStanici) L.push({ t: 'Vystúpiť', f: () => this.h.vystup() }); L.forEach((v, i) => { v.main = i === 0 && v.main; });
    this.h.ponuka(L[0] && L[0].main ? L[0].f : null); this.h.volby.ukaz('sprievodca', { nadpis: u ? u.n : HODNOSTI[P.hodn], pod: `správne ${P.ok}, chyby ${P.zle}`, text: `<b>Teraz:</b> ${teraz}`, volby: L });
  }
  krok(dt) { this.t += dt; if ((this.tP = (this.tP || 0) + dt) < 0.4) return; this.tP = 0; if (!this.P && this.h.bez()) this.P = { bez: 1, ok: 0, zle: 0, stan: 0, ul: 0, hodn: 0, tU: 1e9, hl: '', odch: '', voz: new Map(), pr: [], od: Date.now() }; if (this.P) this.panel(); }
}
/** otázka pre rušňovodiča, keď mu sprievodca hlási problém; odp(ano, text) pošle odpoveď späť */
export const PRE_VODICA = ['Počkáme na hliadku', 'Nechaj ho dôjsť', 'Rozumiem. V najbližšej stanici počkáme na hliadku.', 'Nechaj ho dôjsť, nemáme čas čakať.'];
