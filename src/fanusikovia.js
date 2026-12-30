// Misie s futbalovými fanúšikmi (data/misie-futbal.json, includes/fanusikovia.php): nástup pod dohľadom polície, plný vlak, určená koľaj a pri misii pre dvoch hlásenie usporiadateľa.
// Kým ľudia nastupujú, dvere sú otvorené a vlak sa nepohne. Čakanie sa nepočíta ako meškanie.
import './fanusikovia-scena.js';
import { FAN, nabite } from './fanusikovia-ulohy.js';
import { Vlak } from './vlak.js';

const KLUC = 'mytn-fan', NAJMENEJ = 18, NAJVIAC = 45; // s nástupu
const VEDUCI = 'Veliteľ polície';

export class Fanusikovia {
  /** h = { S, online() → Online, spol(), volby, snd, toast, radio(kto, text), zasah, udal(), rucna() = pred vlakom je ručne prehodená výhybka, ine() = beží iný postup, praca() = usporiadateľ ešte pracuje, vlak, slabe } */
  constructor(h) { this.h = h; this.id = 0; this.f = ''; this.T = 0; this.t = 0; }
  get m() { const o = this.h.online(), c = o && o.cp, m = c && !c.hotovo && c.misia; return this.h.S.online && m && FAN[m.vl] ? m : null; }
  /** pred odchodom sa čaká na usporiadateľa */
  get predVet() { return !!(this.id && this.M.dvaja && this.f === 'nastup'); }
  /** o koľko sú úlohy usporiadateľa posunuté oproti krokom misie */
  get posunUloh() { return 1; }
  /** dvere sú otvorené, vlak nesmie odísť */
  get drzi() { return !!this.id && (this.f === 'nastup' || this.f === 'pokyn' || (!!this.M.dvaja && !!this.h.praca())); }
  usp() { const s = this.h.spol(), d = s && s.d; return d && d.vediem && d.rola === 'usporiadatel' && s.druhy() ? d : null; }
  uloz() { try { sessionStorage.setItem(KLUC, JSON.stringify({ id: this.id, f: this.f })); } catch { /* bez úložiska sa po obnovení stránky nastupuje znova */ } }
  zacni(m) {
    this.zrus(); let z = null; try { z = JSON.parse(sessionStorage.getItem(KLUC)); } catch { /* nič */ } const c = this.h.online().cp; Object.assign(this, { id: m.id, vl: m.vl, M: FAN[m.vl], T: 0, ruc: 0, tV: 0, od: 0, s: 0 });
    Vlak.nabite = nabite(m.vl); this.h.vlak.odvaz(); this.f = this.M.nic || (z && z.id === m.id && z.f === 'jazda') || c.i > 1 || this.h.S.stopped !== c.body[0].st ? 'jazda' : 'nastup'; const { zasah } = this.h; zasah.farby = this.M.farby; zasah.cudzi = this.M.cudzi || null; zasah.malo = !!this.h.slabe; this.uloz();
  }
  zrus() { if (this.id) { const { zasah } = this.h; if (this.f === 'nastup' || this.f === 'pokyn') zasah.reset(); Vlak.nabite = null; this.h.vlak.odvaz(); } this.id = 0; this.f = ''; if (this.h.volby.je('fan')) this.h.volby.ukaz('fan', null); }

  krok(dt) {
    const m = this.m; if (!m) { if (this.id) this.zrus(); return; } if (this.id !== m.id) this.zacni(m); const { S } = this.h, ine = this.h.ine(); this.T += dt;
    if (this.drzi && !ine) this.stoj(dt); if ((this.t += dt) < 0.25) return; const d = this.t; this.t = 0; if (this.f === 'nastup' || this.f === 'pokyn') this.nastup(d, ine, Math.abs(S.v)); else if (this.vl === 'hfut2') this.kolaj();
  }
  /** otvorené dvere blokujú ťah ako v skutočnom vlaku */
  stoj(dt) {
    const { S, toast } = this.h, c = this.h.online().cp; if (Math.abs(S.v) > 1) return; if (S.power > 0) { S.power = 0; S.tract = 0; if (this.T > (this.tV || 0)) { this.tV = this.T + 6; toast(this.f === 'pokyn' ? 'Dvere sú ešte otvorené. Najprv ťukni na <b>Potvrdiť odchod</b>.' : 'Dvere sú otvorené, vlak sa nepohne. <b>Počkaj na pokyn.</b>', 'bad'); } } S.v = 0;
    if (c && (this.f === 'nastup' || this.f === 'pokyn') && Date.now() > c.body[0].od) c.kriz = Math.min(18e5, (c.kriz || 0) + dt * 1000); // čakanie na policajtov nie je meškanie
  }
  nastup(d, ine, v) {
    const { volby, zasah, snd, radio } = this.h; if (ine || v > 1 || this.h.udal()) { if (volby.je('fan')) volby.ukaz('fan', null); return; } const u = this.M.dvaja ? this.usp() : null;
    if (!this.od) { this.od = 1; zasah.prid('policia', this.h.S.stopped, 'fnastup'); zasah.dav(this.h.slabe ? 7 : 12); radio(VEDUCI, 'Dobrý deň, tu veliteľ polície. Rozdelíme ľudí po vozňoch, dovtedy stojte. Ozvem sa, keď budú všetci vnútri.'); } this.s += d;
    if (this.f === 'nastup') {
      const F = zasah.fani || [], vnutri = F.length > 0 && F.every((c) => c.hotovy || c.voz), lud = this.s > NAJVIAC || (this.s > NAJMENEJ && vnutri), praca = u && !(u.kar & 1);
      if (!lud || praca) { volby.ukaz('fan', { nadpis: 'Fanúšikovia nastupujú', pod: '', text: `<b>Teraz:</b> ${lud ? 'Počkaj, kým usporiadateľ zavrie dvere a ohlási odchod.' : 'Stoj a počkaj, kým policajti rozdelia ľudí po vozňoch.'}`, volby: [] }); if (!praca || this.s < 240) return; }
      this.f = 'pokyn'; snd.radio(0.6); radio(praca || !u ? VEDUCI : 'Usporiadateľ', 'Všetci sú vnútri a dvere sú voľné. Môžete ísť.'); if (this.M.dvaja && !u) this.h.toast('<b>Usporiadateľ s tebou nejde.</b> Bez neho sa misia nezapíše. Pozvi ho v Mape, klikni na hráča.', 'bad');
    }
    volby.ukaz('fan', { nadpis: 'Všetci sú vnútri', pod: '', text: '<b>Teraz:</b> Potvrď odchod. Plný vlak sa rozbieha pomalšie a dlhšie brzdí.', volby: [{ t: 'Potvrdiť odchod', main: 1, f: () => this.odchod() }] });
  }
  odchod() { if (this.f !== 'pokyn') return; this.f = 'jazda'; this.uloz(); this.h.volby.ukaz('fan', null); this.h.snd.beep(990, 0.2); this.h.zasah.odidi(); this.h.radio(VEDUCI, this.M.prazdny === undefined ? 'Ďakujem, sme vo vozňoch s nimi. Šťastnú cestu.' : 'Ďakujem. Vpredu je jedna skupina, vzadu druhá, my sme v prázdnom vozni medzi nimi. Brzdite jemne.'); }
  /** derby: na poslednom úseku platí cesta, ktorú postavil výpravca */
  kolaj() {
    const u = this.h.udal(); if (!u || u.k !== 'xfut24') return; if (u.faza === 'cesta') { if (u.d < 2500 && !this.ruc && this.h.rucna()) { this.ruc = 1; u.treba += 30; this.h.toast('<b>Prehodil si výhybku.</b> Pôjdeš na inú koľaj, než určili policajti. V stanici preto budeš stáť dlhšie.', 'bad'); } }
  }
  /** pokyn do riadku „Teraz“ */
  navod() {
    if (!this.id || !this.m) return null; if (this.f === 'pokyn') return { t: 'Ťukni na Potvrdiť odchod.', p: 'Všetci sú vnútri. Dvere sa zatvoria a môžeš ísť.' };
    if (this.f === 'nastup') return this.M.dvaja && this.s > NAJMENEJ && this.usp() ? { t: 'Počkaj, kým usporiadateľ ohlási odchod.', p: 'Svoju úlohu vidí vo svojej hre. Čakanie sa nepočíta ako meškanie.' } : { t: 'Stoj a počkaj, kým nastúpia fanúšikovia.', p: 'Policajti ich rozdeľujú po vozňoch. Čakanie sa nepočíta ako meškanie.' }; return null;
  }
}
