// Jazdy taxíkom medzi stanicou a letiskom: bežné od staníc Bratislava hlavná stanica, Košice a Poprad-Tatry a taxíkové časti misií letísk.
// Hráč sám šoféruje (MYTN.sofer.misia v src/sofer.js). Miesta, texty, limity aj odmeny posiela server (includes/letiska-jazdy.php), ten overuje polohu taxíka a čas.
import { suma } from './misie.js';
import { autoUloz } from './pokracovanie.js';

const BLIZKO = 250; // m od stredu stanice, kde sa cestujúci ponúknu
export const PRUDKO = 5.5, STRATA = 6; // brzdenie v m/s² a stratená rýchlosť v m/s, od ktorej je pre krehký náklad prudké
const LUDIA = ['', 'jedného cestujúceho s kufrom', 'dvoch cestujúcich s kuframi', 'troch cestujúcich s kuframi', 'štyroch cestujúcich s kuframi'], min = (n) => `${n} ${n === 1 ? 'minúta' : n < 5 ? 'minúty' : 'minút'}`;
const pauza = (ms) => new Promise((r) => setTimeout(r, ms));

/** odsek na kartu, keď vlak misie dorazil a pokračuje sa taxíkom; r = odpoveď servera */
export const letMisiaHtml = (r, e) => (r.letmisia ? `<p class="nova">Misia pokračuje taxíkom: ${e(r.letmisia.n)}. Za druhú časť dostaneš až ${suma(r.letmisia.eur)} a ${r.letmisia.xp} XP. Dokončiť ju môžeš do troch hodín, taxík stojí pri stanici ${e(r.letmisia.st)}.</p>` : '');

export class LetJazda {
  /** h = { S, net, prihl, peso(), sofer, online(), spol(), volby, toast, esc, snd, api(telo), cestStart(stanica), presun(stanica), profil(p) } */
  constructor(h) { this.h = h; this.t = 0; this.D = null; this.st = ''; this.otv = 0; this.r = null; this.O = null; this.brz = 0; this.dv = 0; this.pust = 1; }
  get stanice() { return this.S || (this.S = ['Bratislava hlavná stanica', 'Košice', 'Poprad-Tatry'].map((n) => this.h.net.stations.find((s) => s.name === n)).filter(Boolean)); }
  /** stanica s letiskom, pri ktorej hráč pešo stojí */
  tu() { const p = this.h.peso(); if (!this.h.prihl || !this.h.S.run || !p.on || p.vo || p.auto) return null; return this.stanice.find((s) => Math.hypot(s.x - p.x, s.z - p.z) < BLIZKO) || null; }
  async nacitaj() { try { const D = await this.h.api({ akcia: 'jazdy' }); this.D = D && Array.isArray(D.j) ? D : null; } catch { this.D = null; } }
  letisko() { return this.D && this.D.j.find((q) => q.st === this.st); }
  /** chýba tejto stanici taxíková časť misie? */
  caka() { const c = this.D && this.D.caka; return c && this.letisko() && this.letisko().id === c.let ? c : null; }
  /** tlačidlo do panela cestujúceho v stanici */
  tlacidlo() { return this.st && this.letisko() && !this.r && !this.O ? { t: 'Taxíkom na letisko', f: () => { this.otv = 1; this.t = 9; } } : null; }

  // ---------------------------------------------------------------- jazda
  async start(letisko, misia = '') {
    const { h } = this; if (this.ide || this.r) return; this.ide = 1; this.otv = 0; this.O = null; h.volby.ukaz('let', null);
    try {
      const r = await h.api({ akcia: 'jazda', letisko, misia }), b = r.body[0]; Object.assign(this, { i: 0, od: performance.now(), brz: 0, dv: 0, pust: 1, v0: 0, zle: new Set() });
      try { this.J = await h.sofer.misia({ od: r.od || h.net.stations.findIndex((s) => s.name === r.st), ciel: [...b.p, b.n], okruh: 60, text: () => this.text(), prichod: (s) => this.prichod(s), koniec: (d) => this.koniec(d) }); this.r = r; } catch (e) { h.api({ akcia: 'jzrus' }).catch(() => {}); throw e; }
      h.snd.beep(880, 0.15); h.toast(r.m ? h.esc(b.t) : `Vezieš ${LUDIA[r.ludi]}. Do cieľa máš ${min(r.min)}.`);
    } catch (e) { h.toast(h.esc(e.message), 'bad'); } finally { this.ide = 0; }
  }
  // ---- pokračovanie po obnovení stránky (src/pokracovanie.js); krok a čas pozná server
  get nazovMisie() { return 'Taxíkom na letisko'; }
  ulozStav() { const { r, J } = this; if (!r) return this.ide ? undefined : null; if (!J) return undefined; return { z: r.z, d: { nar: J.narazy, brz: this.brz, auto: autoUloz(this.h.net, J.T) } }; }
  async obnov(d, o) {
    const { h } = this, r = o.r, b = r.body[Math.min(o.i, r.body.length - 1)]; this.ide = 1; try {
      await h.cestStart(h.net.stations.findIndex((s) => s.name === r.st)); this.J = await h.sofer.misia({ od: d.auto, ciel: [...b.p, b.n], okruh: 60, text: () => this.text(), prichod: (s) => this.prichod(s), koniec: (q) => this.koniec(q) }); this.J.narazy = d.nar;
      Object.assign(this, { r, i: Math.min(o.i, r.body.length - 1), od: performance.now() - o.ubeh, brz: d.brz, dv: 0, pust: 1, v0: 0, zle: new Set(), otv: 0, O: null, hl: '' });
    } finally { this.ide = 0; }
  }
  text() {
    const r = this.r; if (!r) return ''; const z = r.min * 60 - (performance.now() - this.od) / 1000, b = r.body[this.i], n = this.J ? this.J.narazy : 0;
    return `${b.t || `Vezieš ${LUDIA[r.ludi]}.`} ${z > 0 ? `Ostáva ${z > 90 ? min(Math.ceil(z / 60)) : Math.ceil(z) + ' s'}.` : 'Meškáš, odmena bude nižšia.'}${n ? ` Nárazy: ${n}.` : ''}${r.hladko ? this.brz ? ` Prudké brzdenia: ${this.brz}.` : ' Brzdi krátko a radšej skôr.' : ''}`;
  }
  /** taxík zastavil v cieli */
  prichod() { const r = this.r; if (!r) return; const q = r.body[this.i].q; if (!q) return this.dokonci(); this.h.snd.radio(0.6); this.otazka(q); }
  otazka([t, L, ok, nie]) {
    const { esc, volby, snd } = this.h; volby.ukaz('let', { nadpis: esc(this.r.body[this.i].n), text: esc(this.hl ? `${this.hl} ${t}` : t), volby: L.map((x, k) => ({ t: esc(x), main: L.length === 1, f: () => { if (this.ide) return; if (k === ok) { this.hl = ''; return this.dalej(); } snd.beep(300, 0.2); this.hl = nie; this.zle.add(k); this.otazka([t, L, ok, nie]); }, k })).filter((x) => !this.zle.has(x.k)) });
  }
  /** pošle polohu taxíka a potom akciu, ktorú server podľa nej overí */
  async over(b) {
    const on = this.h.online(); let ch = null; for (let i = 0; i < 3; i++) { if (i) await pauza(2500); try { for (let k = 0; k < 50 && on.bezi; k++) await pauza(100); await on.sync(); return await this.h.api(b); } catch (e) { ch = e; if (!this.r) break; } } throw ch;
  }
  async dalej() {
    const { h } = this, r = this.r; this.ide = 1; h.volby.ukaz('let', null);
    try { await this.over({ akcia: 'krok' }); if (this.r !== r) return; this.i++; this.zle.clear(); const b = r.body[this.i]; h.snd.beep(990, 0.2); h.toast(h.esc(b.t)); if (!await this.J.novyCiel([...b.p, b.n])) h.toast('Cesta sa nenašla, choď podľa mapy.', 'bad'); }
    catch (e) { h.toast(h.esc(e.message), 'bad'); if (this.r === r) this.otazka(r.body[this.i].q); } finally { this.ide = 0; }
  }
  async dokonci() {
    const { h } = this, r = this.r; if (this.ide) return; this.ide = 1;
    try {
      const o = await this.over({ akcia: 'ciel', narazy: this.J.narazy, brzdy: this.brz }); if (this.r === r) { this.r = null; this.J.T.v = 0; h.peso().von(); } this.J = null; if (o.profil) h.profil(o.profil); if (o.stav) this.D = o.stav; if (o.spol) h.spol().stav(o.spol); h.snd.beep(990, 0.3); this.vysledok(r, o);
    } catch (e) { h.toast(h.esc(e.message), 'bad'); if (this.r === r) h.volby.ukaz('let', { nadpis: 'Si v cieli', text: 'Príchod sa nepodarilo ohlásiť.', volby: [{ t: 'Skúsiť znova', main: 1, f: () => { h.volby.ukaz('let', null); this.dokonci(); } }] }); } finally { this.ide = 0; }
  }
  vysledok(r, o) {
    const { h } = this, L = []; if (o.narazy) L.push(`nárazy: ${o.narazy}`); if (o.brzdy) L.push(`prudké brzdenia: ${o.brzdy}`); if (o.mes) L.push('meškanie'); const zraz = L.length ? ` Dostal si ${o.k} % odmeny (${L.join(', ')}).` : '';
    const st = h.net.stations.findIndex((s) => s.name === r.st), zavri = () => { this.O = null; h.volby.ukaz('let', null); }, spat = { t: 'Späť na stanicu', main: 1, f: () => { zavri(); h.presun(st).catch((e) => h.toast(h.esc(e.message), 'bad')); } };
    this.O = o.dvaja ? { nadpis: 'Cestujúci sú na stanici', text: `${h.esc(o.z)}${L.length ? ` Odmena za misiu bude ${o.k} % (${L.join(', ')}).` : ''}`, volby: [{ t: 'Nastúpiť do vlaku', main: 1, f: () => { zavri(); h.spol().nastup(); } }, { t: 'Neskôr', f: zavri }] }
      : { nadpis: o.m ? 'Misia je splnená' : 'Cestujúci sú na letisku', pod: `${suma(o.eur)} a ${o.xp} XP`, text: `${o.m ? h.esc(o.z) : 'Kufre sú vyložené, všetci stihli lietadlo.'}${zraz}${o.hot ? ` Misie letísk: ${o.hot[0]} zo ${o.hot[1]}.` : ''}`, volby: [spat, { t: 'Ostať tu', f: zavri }] };
    h.volby.ukaz('let', this.O);
  }
  /** hráč vystúpil alebo mal zrážku skôr, než dorazil */
  koniec(dovod) {
    if (!this.r) return; const { h } = this, m = this.r.m; this.r = null; this.J = null; this.hl = ''; h.volby.ukaz('let', null); h.api({ akcia: 'jzrus' }).then((D) => { this.D = D && D.j ? D : null; }).catch(() => {});
    setTimeout(() => h.toast(dovod === 'zrazka' ? 'Po zrážke cestujúci odišli iným taxíkom.' : m ? 'Jazda taxíkom sa skončila predčasne. Začať ju môžeš znova pri stanici.' : 'Vystúpil si pred cieľom, cestujúci odišli iným taxíkom.', 'bad'), 50); /* až po hlásení o vystúpení */
  }
  /** po dokončení vlaku: hráč sa ocitne pešo na stanici a hneď vyráža */
  async pokracuj(lm) { const i = this.h.net.stations.findIndex((s) => s.name === lm.st); await this.h.cestStart(i); await this.start(lm.let, lm.m); }
  /** taxikár v misii pre dvoch ide na letisko po cestujúcich */
  async dvaja() { const p = this.h.peso(); if (this.ide || this.r) return; if (!this.h.S.run || !p.on || p.vo || p.auto) try { await this.h.cestStart(this.h.net.stations.findIndex((s) => s.name === 'Košice')); } catch (e) { return this.h.toast(this.h.esc(e.message), 'bad'); } await this.start('kosice', 'hlet4'); }

  // ---------------------------------------------------------------- každý snímok
  /** prudké brzdenie: plná brzda, kým auto nestratí STRATA m/s; jedno stlačenie sa ráta raz, náraz nie */
  brzdenie(dt) {
    const v = Math.abs(this.J.T.v), d = this.v0 - v; this.v0 = v; if (dt <= 0) return; if (d / dt < PRUDKO) { this.dv = 0; this.pust = 1; return; } if (d > 2.5) return; this.dv += d;
    if (this.pust && this.dv > STRATA) { this.pust = 0; this.brz++; this.h.snd.beep(300, 0.15); this.h.toast('Pozor na sklo, to bolo prudké!', 'bad'); }
  }
  krok(dt) {
    if (this.r && this.J && this.r.hladko) this.brzdenie(dt); if ((this.t += dt) < 0.5) return; this.t = 0; const { volby, S, esc } = this.h; if (this.r || this.ide) return;
    if (this.O) { if (!S.run) { this.O = null; volby.ukaz('let', null); } return; }
    const s = this.tu(), n = s ? s.name : ''; if (n !== this.st) { this.st = n; this.otv = 0; this.nie = 0; this.D = null; if (n) this.nacitaj(); } const q = n && this.letisko(), c = q && this.caka();
    if (!q || this.nie || (S.cest && !this.otv && !c)) { if (volby.je('let')) volby.ukaz('let', null); return; }
    const nie = { t: 'Teraz nie', f: () => { if (S.cest && !c) this.otv = 0; else this.nie = 1; this.t = 9; } };
    volby.ukaz('let', c ? { nadpis: esc(c.n), text: 'Vlak je v cieli, ostáva doviezť cestujúcich taxíkom na letisko.', volby: [{ t: 'Pokračovať taxíkom', main: 1, f: () => this.start(q.id, c.m) }, nie] }
      : { nadpis: 'Cestujúci na letisko', pod: `${suma(q.eur)} a ${q.xp} XP`, text: q.ost ? `Pred stanicou čakajú ľudia s kuframi. Odvez ich taxíkom, šoféruješ ty. Máš na to ${min(q.min)}, nárazy a meškanie znižujú odmenu. Dnes ti ešte zaplatia jázd: ${q.ost}.` : 'Dnes už všetkých odviezli. Ďalší cestujúci prídu zajtra.', volby: q.ost ? [{ t: 'Odviezť cestujúcich', main: 1, f: () => this.start(q.id) }, nie] : [nie] });
  }
}
