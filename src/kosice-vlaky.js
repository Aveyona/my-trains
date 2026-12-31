// Misie z Košíc, v ktorých obaja hráči vedú vlak: Dva vlaky pred búrkou (hkna4 predný, hkna5 zadný) a Postrk na Slanec (hkna6 vpredu, hkna7 návrat postrku).
// Stav si hry vymieňajú cez server (akcia kvstav, includes/kosice-dvaja.php), každý zapisuje len svoj záznam. Prekážky, zahriatie a hmotnosť vlaku sú vymyslené, stúpanie pred Slancom je z výškových údajov trate.

const ROLA = { druhyvlak: { m: 'hkna4', d: 'hkna5' }, postrk: { m: 'hkna6', d: 'hkna7' } };
/** prekážky na trati: ostáva = metre do Michalian, v = najviac km/h pre zadný vlak */
export const PREKAZKY = [{ d: 38000, k: 0 }, { d: 29000, k: 1 }, { d: 19000, k: 2 }, { d: 9000, k: 0 }];
const DRUHY = [
  { n: 'Konáre', v: 40, vid: 'Vietor zlomil konár, visí až k vozňom.', hl: 'Konáre pri trati, choď pomaly.' },
  { n: 'Zver', v: 50, vid: 'Srny utekajú pred búrkou cez koľaje.', hl: 'Srny na trati, dávaj pozor.' },
  { n: 'Návestidlo', v: 30, vid: 'Návestidlo zhaslo, blesk zrejme vypol prúd.', hl: 'Návestidlo nesvieti, choď podľa zraku.' },
];
/** poradie druhov prekážok sa mení podľa času začiatku predného vlaku, obe hry ho majú rovnaké */
export const druhPrekazky = (zac, i) => (PREKAZKY[i].k + Math.floor(zac / 1000)) % 3;
const ROZ = [2000, 8000], RIDI = 3000 /* odkedy sa ráta rozostup */, VIDI = 600, OHLAS = 2500;
/** vrchol stúpania je asi 3 km pred Slancom, za ním už vlak ide sám */
export const VRCHOL = [3050, 1500];
const km = (m) => (m >= 950 ? `${(m / 1000).toFixed(1).replace('.', ',')} km` : `${Math.max(0, Math.round(m / 10) * 10)} m`), CAS = 2.5, CERST = 20000;

/** hmotnosť v kg, ktorú treba vlaku pridať, aby ho v stúpaní s 14 ‰ jeden rušeň nevytiahol a dva áno */
export const zataz = (sila, hmota) => Math.max(0, 1.4 * sila / (9.81 * 0.0165) - hmota);

export class DvaVlaky {
  /** h = { S, spol, volby(), online(), udal, vlak, spr, spec(), esc, toast, snd, api(b), start(id) } */
  constructor(h) { this.h = h; this.ja = this.on = null; this.t = 0; this.tP = 99; this.nuluj(''); }
  nuluj(m) { this.m = m; this.ch = 0; this.hl = [0, 0, 0, 0]; this.min = [0, 0, 0, 0]; this.p = 0; this.odp = 0; this.vrch = 0; this.r = this.zleR = this.nes = 0; this.spust = 0; this.bol = null; this.vys = {}; }
  /** misia, ktorú hráč práve hrá v tejto dvojici: jeho vlastná jazda alebo tlačenie vo vlaku vodiča */
  get moja() { const c = this.h.online() && this.h.online().cp, v = c && !c.hotovo && c.misia && c.misia.vl; if (/^hkna[4567]$/.test(v || '')) return v; return this.tlaci ? 'hkna7' : ''; }
  get d() { const d = this.h.spol.d; return d && ROLA[d.rola] ? d : null; }
  /** druhý hráč sedí v postrku na konci vlaku vodiča */
  get tlaci() { const d = this.d; return !!(d && d.rola === 'postrk' && !d.vediem && this.h.S.sleduj === d.s && !this.odp); }
  /** metre do cieľa vlastnej jazdy, -1 = nevie sa */
  ostava() {
    const o = this.h.online(), c = o && o.cp, S = this.h.S; if (!c || !S.run || S.sleduj) return -1; const B = c.body, b = B[Math.min(c.i, B.length - 1)], s = o.st[b.st], q = this.h.udal.pred().find((x) => x.st === b.st), z = o.h.center, l = q ? q.d : Math.hypot(s.x - z.x, s.z - z.z) * 1.12; return Math.max(0, Math.round(B[B.length - 1].d - b.d + l));
  }
  chyba(t) { this.ch++; this.h.snd.beep(300, 0.25); this.h.toast(t, 'bad'); this.tP = 99; }
  async pytaj() {
    if (this.ide) return; this.ide = 1; const m = this.moja, S = this.h.S, o = this.h.online(); try { const r = await this.h.api({ akcia: 'kvstav', ...(m ? { m, d: this.ostava(), v: Math.round(S.v * 3.6), p: this.tlaci ? this.p : Math.round(S.power), b: S.brake > 0.5 || S.emerg ? 1 : 0, h: this.hl, ch: this.ch, odp: this.odp, vrch: this.vrch } : {}), ...(this.tlaci ? { tlaci: 1 } : {}) }); if (r && r.ok) { this.ja = r.ja; this.on = r.on; this.tOn = performance.now() - (r.on ? r.on.vek : 0); } } catch (e) { /* spojenie sa skúsi znova o chvíľu */ } this.ide = 0;
  }
  /** druhý hráč sa hlásil pred chvíľou */
  get zivy() { return !!this.on && performance.now() - this.tOn < CERST; }
  ukaz(o) { this.h.volby().ukaz('kna', o); }
  /** sila postrku pre jazdu vodiča, 0 až 1 */
  get tlak() { const o = this.on; return this.m === 'hkna6' && !this.spust && this.zivy && o && o.m === 'hkna7' && !o.odp ? o.p / 10 : 0; }
  krok(dt) {
    if ((this.t += dt) < 0.25) return; const T = this.t, { S } = this.h, d = this.d, m = this.moja; this.t = 0; S.kvLim = null; if (!m && !d) { if (this.m || this.on) { this.nuluj(''); this.on = this.ja = null; this.ukaz(null); } S.tlak = S.navyse = 0; return; }
    if (m !== this.m && !(this.m === 'hkna7' && !m && this.odp)) { const o = this.m === 'hkna7' && m === 'hkna7' ? this.ch : 0; this.nuluj(m); this.ch = o; this.tP = 99; } if ((this.tP += T) > CAS) { this.tP = 0; this.pytaj(); }
    S.tlak = this.tlak; S.navyse = this.m === 'hkna6' && !this.spust ? zataz(this.h.spec().force, this.h.vlak.mass) : 0;
    this.ukaz(!m ? this.cakaren(d) : m === 'hkna4' ? this.predny(T) : m === 'hkna5' ? this.zadny(T) : m === 'hkna6' ? this.vpredu(T) : this.tlaci ? this.vzadu(T) : null);
  }
  /** druhý hráč ešte nejde: ponuka začať svoju časť */
  cakaren(d) {
    const o = this.on, R = ROLA[d.rola], e = this.h.esc; if (d.vediem || !o || o.m !== R.m || o.hot) return null; if (d.rola === 'druhyvlak') return { nadpis: 'Dva vlaky pred búrkou', pod: 'zadný vlak', text: `${e(d.meno)} vedie predný vlak. Ty povezieš za ním tabuľové sklo.`, volby: [{ t: 'Nastúpiť do zadného vlaku', main: 1, f: () => this.zacni(R.d) }] };
    if (this.odp || o.vrch) return { nadpis: 'Postrk na Slanec', pod: 'vlak je na vrchole', text: 'Tvoja práca na kopci sa skončila. Vráť sa s rušňom do Košíc.', volby: [{ t: 'Vrátiť sa do Košíc', main: 1, f: () => this.zacni(R.d) }] };
    return { nadpis: 'Postrk na Slanec', pod: 'rušeň na konci vlaku', text: `${e(d.meno)} vedie vlak s uhlím. Ty budeš tlačiť vzadu.`, volby: [{ t: 'Nastúpiť do postrku', main: 1, f: () => this.h.spol.nastup() }] };
  }
  async zacni(id) { if (this.zac) return; this.zac = 1; try { await this.h.start(id); } catch (e) { this.h.toast(this.h.esc(e.message), 'bad'); } this.zac = 0; }
  /** metre medzi vlakmi; null = ešte sa neráta */
  rozostup(a, b) { return a < 0 || b < 0 || a > 45000 - RIDI ? null : b - a; }
  strazRozostup(r, T) { if (r === null || !this.zivy) return ''; const zle = r < ROZ[0] ? 'malý' : r > ROZ[1] ? 'veľký' : ''; this.r = zle ? this.r + T : 0; if (this.r > 90) { this.r = 0; this.chyba(`Rozostup vlakov je už dlho príliš ${zle}.`); } return zle; }
  predny(T) {
    const d = this.ostava(), o = this.on && this.on.m === 'hkna5' ? this.on : null, kto = this.h.esc((this.h.spol.d || {}).meno || 'Druhý hráč'), r = o ? this.rozostup(d, o.d) : null; if (!this.ja || d < 0) return null;
    const i = PREKAZKY.findIndex((p, i) => !this.hl[i] && d < p.d && d > p.d - OHLAS); if (i >= 0) { const k = druhPrekazky(this.ja.zac, i); if (!this.vys['v' + i]) { this.vys['v' + i] = 1; this.h.snd.beep(1040, 0.2); } return { nadpis: 'Čo hlásiš zadnému vlaku?', pod: `ostáva ${km(d - (PREKAZKY[i].d - OHLAS))}`, text: `<b>Teraz:</b> ${DRUHY[k].vid} Vyber hlásenie do vysielačky.`, volby: DRUHY.map((q, j) => ({ t: q.n, f: () => this.ohlas(i, j === k) })) }; }
    PREKAZKY.forEach((p, i) => { if (!this.hl[i] && d <= p.d - OHLAS) { this.hl[i] = 2; this.chyba('Prekážku si nenahlásil, zadný vlak o nej nevie.'); } });
    if (o && o.hot) return { nadpis: 'Dva vlaky pred búrkou', pod: 'predný vlak', text: `${kto} je už v cieli.`, volby: [] };
    const zle = this.strazRozostup(r, T); return { nadpis: 'Dva vlaky pred búrkou', pod: 'predný vlak', text: !o ? 'Zadný vlak sa ešte pripravuje. Choď podľa riadku Teraz, prekážky mu hlás vysielačkou.' : `${r === null ? 'Zadný vlak ide za tebou.' : `Rozostup ${km(Math.max(0, r))}. ${zle === 'malý' ? 'Je malý, trochu zrýchli.' : zle ? 'Je veľký, trochu spomaľ.' : 'Je v poriadku.'}`}`, volby: [] };
  }
  ohlas(i, ok) { if (this.hl[i]) return; this.hl[i] = ok ? 1 : 2; this.h.snd.radio(0.6); this.tP = 99; if (ok) this.h.toast('Hlásenie odišlo zadnému vlaku.'); else this.chyba('Nahlásil si niečo iné, než je na trati.'); }
  zadny(T) {
    const d = this.ostava(), o = this.on && this.on.m === 'hkna4' ? this.on : null, v = Math.abs(this.h.S.v) * 3.6; if (!o || d < 0) return null; const H = o.h || {};
    PREKAZKY.forEach((p, i) => { if (this.min[i]) return; const D = DRUHY[druhPrekazky(o.zac, i)]; if (this.vys['z' + i] !== undefined && d <= p.d && this.vys['z' + i] > p.d) { this.min[i] = 1; if (v > D.v + 4) this.chyba(`${D.n}: prešiel si rýchlosťou ${Math.round(v)} km/h. Sklo sa otriaslo.`); else { this.h.snd.beep(990, 0.2); this.h.toast(`${D.n}: prešiel si bezpečne.`); } } this.vys['z' + i] = d; if (+H[i] === 1 && !this.vys['h' + i]) { this.vys['h' + i] = 1; this.h.online().radio((this.h.spol.d || {}).meno || 'Predný vlak', `${D.hl} Najviac ${D.v} km/h.`); } });
    const i = PREKAZKY.findIndex((p, i) => !this.min[i] && d > p.d && d < p.d + (+H[i] === 1 ? 3500 : VIDI)); if (i >= 0) { const D = DRUHY[druhPrekazky(o.zac, i)], x = d - PREKAZKY[i].d; this.h.S.kvLim = { v: D.v, d: x - 150, t: +H[i] === 1 ? `Predný vlak hlási: ${D.hl}` : `${D.n} na trati.` }; return { nadpis: D.n, pod: `o ${km(x)}`, text: `<b>Teraz:</b> ${v > D.v ? (x < 1500 ? 'Brzdi' : 'Pomaly uberaj') : 'Drž rýchlosť'}. Prejdi tadiaľ najviac ${D.v} km/h${+H[i] === 1 ? '' : ', predný vlak ju nenahlásil'}.`, volby: [] }; }
    const r = this.rozostup(o.hot ? 0 : o.d, d), zle = o.hot ? '' : this.strazRozostup(r, T); return { nadpis: 'Dva vlaky pred búrkou', pod: 'zadný vlak', text: o.hot ? 'Predný vlak je už v Michaľanoch a čaká na teba.' : r === null ? 'Predný vlak ešte nie je ďaleko. Odíď až na povolenie a drž odstup aspoň 2 km.' : `Predný vlak je pred tebou ${km(Math.max(0, r))}. ${zle === 'malý' ? 'Spomaľ, rozostup je malý.' : zle ? 'Zrýchli, rozostup je veľký.' : 'Rozostup je v poriadku.'}`, volby: [] };
  }
  /** nesúlad ťahu dvoch rušňov: 12 sekúnd vkuse je chyba */
  sulad(a, b, brzda, T, text) { const zle = (brzda && b > 0) || (!brzda && Math.abs(a - b) > 3); this.nes = zle ? this.nes + T : 0; if (this.nes > 12) { this.nes = 0; this.chyba(text); } return zle; }
  vpredu(T) {
    const { S, vlak } = this.h, d = this.ostava(), o = this.on && this.on.m === 'hkna7' ? this.on : null, kto = this.h.esc((this.h.spol.d || {}).meno || 'Druhý hráč'), v = Math.abs(S.v) * 3.6; if (this.spust) return null;
    if (!o || !this.zivy) return { nadpis: 'Postrk na Slanec', pod: 'rušeň vpredu', text: `<b>Teraz:</b> ${v > 1 ? 'Zastav a počkaj' : 'Počkaj'}, ${kto} ešte nie je v zadnom rušni. Sám vlak do kopca nevytiahneš.`, volby: [] };
    if (o.odp || (d >= 0 && d < VRCHOL[1])) { if (!o.odp) this.chyba('Postrk sa neodpojil na vrchole.'); this.spust = this.vrch = 1; this.tP = 99; S.tlak = S.navyse = 0; if (/^R/.test((vlak.voz[vlak.voz.length - 1] || { t: { m: {} } }).t.m.id || '')) this.h.spr.pustiKoniec(); this.h.snd.radio(0.6); this.h.toast('Postrk je odpojený. Do Slanca už ideš sám dole kopcom.'); return null; }
    if (d >= 0 && d < VRCHOL[0]) { this.vrch = 1; S.kvLim = { v: 45, d: 0, t: 'Zadný rušeň sa na vrchole za jazdy odpojí.' }; return { nadpis: 'Vrchol', pod: `do Slanca ${km(d)}`, text: `<b>Teraz:</b> ${v < 15 ? 'Pridaj, choď aspoň 15 km/h.' : v > 45 ? 'Spomaľ na 45 km/h.' : 'Drž rýchlosť.'} Zadný rušeň sa za jazdy odpojí.`, volby: [] }; }
    const zle = this.sulad(S.power, o.p, S.brake > 0.5 || S.emerg, T, 'Rušne dlho neťahali spolu, spriahla trpia.'); return { nadpis: 'Postrk na Slanec', pod: 'rušeň vpredu', text: `Ty máš ťah ${Math.round(S.power)}, vzadu je ${o.p}. ${zle ? 'Počkaj, kým sa zadný rušeň vyrovná.' : 'Ťaháte spolu.'} Ťah meň po malých krokoch.`, volby: [] };
  }
  vzadu(T) {
    const o = this.on && this.on.m === 'hkna6' ? this.on : null; if (!o) return { nadpis: 'Postrk na Slanec', pod: 'rušeň vzadu', text: 'Počkaj, kým sa ozve predný rušeň.', volby: [] }; const nas = (x) => () => { this.p = Math.max(0, Math.min(10, this.p + x)); this.tP = 99; this.t = 1; this.h.snd.beep(x > 0 ? 700 : 500, 0.06); }, V = [{ t: 'Pridať ťah', f: nas(1) }, { t: 'Ubrať ťah', f: nas(-1) }, { t: 'Ťah na nulu', f: nas(-10) }];
    if (o.d >= 0 && o.d < VRCHOL[0]) return { nadpis: 'Vrchol', pod: `ťah ${this.p}, vlak ${Math.abs(o.v)} km/h`, text: `<b>Teraz:</b> ${this.p ? 'Uber ťah na nulu.' : Math.abs(o.v) < 10 ? 'Počkaj, kým sa vlak rozbehne aspoň na 10 km/h.' : 'Odpoj svoj rušeň od vlaku.'}`, volby: this.p ? [V[2]] : Math.abs(o.v) >= 10 ? [{ t: 'Odpojiť rušeň', main: 1, f: () => { this.odp = 1; this.m = 'hkna7'; this.tP = 99; this.h.snd.radio(0.6); this.posliOdp(); } }] : [] };
    const ciel = o.b ? 0 : o.p, zle = this.sulad(o.p, this.p, !!o.b, T, 'Zadný rušeň dlho netlačil spolu s predným, spriahla trpia.'); return { nadpis: 'Postrk na Slanec', pod: `ťah ${this.p} z 10`, text: `<b>Teraz:</b> ${o.b ? (this.p ? 'Predný rušeň brzdí, uber ťah na nulu.' : 'Predný rušeň brzdí, počkaj.') : this.p === ciel ? (ciel ? `Drž ťah ${ciel}, rušne pracujú spolu.` : 'Počkaj, kým predný rušeň pridá ťah.') : `Nastav ťah na ${ciel}, toľko má predný rušeň.`}${zle ? ' Ponáhľaj sa.' : ''}<br><small>Vlak ide ${Math.abs(o.v)} km/h${o.d > 0 ? `, na vrchol ostáva ${km(o.d - VRCHOL[0])}` : ''}.</small>`, volby: V };
  }
  /** odpojenie musí dôjsť vodičovi, preto sa posiela, kým ho server nepotvrdí */
  async posliOdp() { for (let i = 0; i < 8; i++) { try { const r = await this.h.api({ akcia: 'kvstav', m: 'hkna7', tlaci: 1, d: -1, v: 0, p: 0, b: 0, h: [], ch: this.ch, odp: 1 }); if (r && r.ja && r.ja.odp) { this.ja = r.ja; this.on = r.on; return; } } catch (e) { /* skúsi sa znova */ } await new Promise((r) => setTimeout(r, 1500)); } }
}
/** riadok na kartu po misii */
export const kartaDvoch = (q, suma, esc) => (!q ? '' : q.sam ? '<p class="nova"><b>Misia bola pre dvoch a druhý hráč svoju časť nezačal, preto odmena nie je.</b></p>' : `${q.caka ? `<p class="nova"><b>Odmena ${suma(q.caka)} počká na druhý vlak.</b> Pripíše sa ti, keď do cieľa príde aj ${esc(q.meno)}, najneskôr do dvoch hodín.</p>` : ''}<p>${q.ch ? `Spoločné chyby: ${q.ch}. Za každú je odmena o 5 % nižšia, najviac o polovicu.` : 'Obaja ste jazdili bez chyby.'}</p>`);
