// Prednosť pri výhybkách stanice: má ju hráč s najväčším podielom v nej, keď je v riadení premávky a má otvorený jej plán. Kto to je, hlási web (mytn_vypravca_prednost).
// Výpravca, ktorý stanicu práve ovláda, dostane upozornenie, nové cesty už nestavia, rozrobené dobehnú a potom stanicu uvoľní. O každú výhybku sa naďalej žiada server premávky,
// preto sa pod vlakom ani v pridelenej ceste neprestaví nič, nech stanicu ovláda ktokoľvek.
// Výhybku, ktorú predošlý výpravca práve menil, server nástupcovi pustí najneskôr po 3 minútach (tak chráni cesty výpravcov medzi sebou).
export class Prednost {
  /** p = PlanStanice */
  constructor(p) { this.p = p; this.zrus(); }
  /** q = { pl: názov stanice, id, meno, tu }; pusta = stanicu som uvoľnil a znova sa o ňu nehlásim, kým je tu ten, kto má prednosť */
  zrus() { this.q = null; this.pusta = false; this.kl = ''; }
  get ja() { return !!this.q && this.q.id === this.p.o.cfg.id; }
  /** prednosť má niekto iný a práve je pri tejto stanici */
  get cudzia() { return !!this.q && !this.ja && this.q.tu; }
  /** každých koľko taktov (0,2 s) sa plán hlási o stanicu: kto na ňu s prednosťou čaká, po sekunde */
  get takt() { return this.ja && this.p.ma ? 5 : 100; }
  nova(q) {
    const { p } = this; if (!p.otvoreny || !p.dis) return this.zrus(); if (q && q.pl !== p.o.meno(p.st)) return; const h = p.o.h, bola = this.cudzia; this.q = q || null; const kl = this.kl; this.kl = [this.ja, this.cudzia, !!p.ma, q ? q.id : 0].join(); if (kl === this.kl) return;
    if (this.cudzia && !bola) { p.od = p.nav = null; p.vl = 0; if (!p.ma) { h.toast(`<b>Prednosť pri výhybkách má ${h.esc(q.meno)}</b>, vlastní v stanici najväčší podiel. ${p.cesty.C.length ? 'Postavené cesty dobehnú, potom mu stanicu odovzdáš.' : 'Stanicu mu odovzdávaš.'}`, 'bad'); if (h.snd) h.snd.beep(620, 0.2); } }
    if (!this.cudzia && this.pusta) { this.pusta = false; p.ma = 0; p.o.kol.stanica(p.st); } p.popis(); p.lista(); p.kresli();
  }
  /** takt plánu: odovzdanie, až keď žiadna cesta nie je rozrobená a výhybky sú vrátené */
  krok() {
    const { p } = this; if (!this.cudzia || this.pusta || p.ma || !p.otvoreny || !p.dis) return; const C = p.cesty; if (C.C.length) return; if (C.R.size) C.vratRucne(); if (C.f.length) return;
    this.pusta = true; p.ma = this.q.id; p.o.kol.stanica(-1); p.popis(); p.lista();
  }
  /** server mi pridelil stanicu, ktorú dovtedy ovládal niekto iný */
  prevzata() { if (this.ja) this.p.o.h.toast('<b>Výhybky stanice ovládaš ty.</b> Máš v nej najväčší podiel.', 'ok'); }
  /** veta do hlavičky plánu; '' = platí bežný text */
  popis() {
    const { q, p } = this; if (!q) return ''; if (this.cudzia) return p.ma ? `Výhybky ovláda ${q.meno}, má v stanici najväčší podiel. Keď odíde, môžeš ich ovládať ty.` : `Prednosť má ${q.meno}, najväčší podiel v stanici. Odovzdáš mu ju, keď dobehnú postavené cesty.`;
    if (this.ja) return p.ma ? 'Máš tu najväčší podiel, máš prednosť. Stanicu dostaneš, keď terajší výpravca dokončí postavenú cestu.' : 'Máš tu najväčší podiel, pri výhybkách máš prednosť. Ťukni na výhybku a prestaví sa.'; return p.ma ? '' : `Ťukni na výhybku a prestaví sa. Prednosť tu má ${q.meno} (najväčší podiel), keď príde riadiť túto stanicu.`;
  }
  /** riadok pod plánom namiesto návodu na stavanie ciest */
  riadok() { return this.cudzia && !this.p.ma ? `<span>Nové cesty už nepostavíš, stanicu preberá ${this.p.o.h.esc(this.q.meno)}.</span>` : ''; }
}
