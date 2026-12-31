// Karčiho misie pre dvoch: Karči vedie elektráreň, Domino robí prácu okolo nej. Misie sú v data/misie-karci.json, stav dvojice stráži server (includes/karci.php).
// Počas jazdy Domino kúri: tlak v kotle závisí od toho, ako prikladá (src/kotol.js). Keď Karči zastaví pri úlohe, Dominovi sa otvorí jeho časť práce a vlak naňho chvíľu počká. Sám hráč je Karči a prácu Domina urobí hra.

import { VETERINAR } from './farmy-ulohy.js';
import { STRAZCA } from './zlato-ulohy.js';
import { STRELEC, CIELE } from './strelec-ulohy.js';
import { USPORIADATEL } from './fanusikovia-ulohy.js';
import { HANDLOVA, handlovaMeno } from './handlova-ulohy.js';
import { POSTUPY } from './postup-texty.js';
import { OCEL, jeOcel } from './ocel-ulohy.js';
import { ZACHRANA, ZACHRANA_REMESLO, ZACHRANA_SVETLO, misiaId } from './zachrana-ulohy.js';

/** úlohy Domina podľa bočnej misie: [čo robiť teraz, tlačidlo, koľkokrát, hotovo] */
export const DOMINO = {
  ...ZACHRANA,
  ...OCEL,
  xkar11: ['Nalož suché polená zo skladu.', 'Naložiť poleno', 6, 'Drevo je naložené.'],
  xkar12: ['Prikladaj do kotla, kým sa generátor neroztočí.', 'Priložiť do kotla', 5, 'Generátor sa točí.'],
  xkar13: ['Zapoj kábel do stanice a zapni svetlo.', ['Zapojiť kábel', 'Zapnúť svetlo'], 2, 'Stanica svieti.'],
  xkar14: ['Vyhoď mokré polená a prilož suché.', ['Vyhodiť mokré', 'Vyhodiť mokré', 'Priložiť suché', 'Priložiť suché'], 4, 'Kotol zase hreje.'],
  xkar15: ['Vymeň vyhorenú poistku.', ['Vybrať starú poistku', 'Vložiť novú poistku', 'Zapnúť istič'], 3, 'Poistka drží.'],
  xkar21: ['Skontroluj po zastavení všetky štyri kolesá.', 'Skontrolovať koleso', 4, 'Kolesá sú v poriadku.'],
  xkar22: ['Obíď elektráreň a pozri, či sú všetky kolesá na koľajniciach.', 'Skontrolovať koleso', 4, 'Všetky kolesá sú na koľaji.'],
  xkar23: ['Odmeraj vodu v pohári a zapíš výsledok.', ['Odmerať vodu', 'Zapísať výsledok'], 2, 'Skúška je zapísaná.'],
  xkar24: ['Očisti kolesá od lístia.', 'Očistiť koleso', 4, 'Kolesá sú čisté.'],
  xkar31: ['Vystúp a hľadaj kyticu pri trati.', ['Pozrieť pod kríky', 'Pozrieť do priekopy', 'Zdvihnúť kyticu'], 3, 'Kytica je na svete.'],
  xkar32: ['Daj klinčekom vodu.', ['Naliať vodu do pohára', 'Vložiť klinčeky'], 2, 'Klinčeky majú vodu.'],
  xkar33: ['Vystúp a odovzdaj Zlatke kyticu.', ['Uhladiť si vlasy', 'Odovzdať kyticu'], 2, 'Zlatka má kyticu.'],
  xkar34: ['Vyber nové klinčeky a poďakuj.', ['Vybrať klinček', 'Vybrať klinček', 'Vybrať klinček', 'Poďakovať'], 4, 'Nová kytica je hotová.'],
  xkar41: ['Pomôž hosťom nastúpiť.', ['Pomôcť babke', 'Pomôcť krstnému', 'Podať tortu'], 3, 'Hostia sú vnútri.'],
  xkar42: ['Prikladaj do kotla, kým generátor nejde naplno.', 'Priložiť do kotla', 6, 'Generátor ide naplno.'],
  xkar43: ['Natiahni kábel k hostincu a zapni svetlo.', ['Rozvinúť kábel', 'Zapojiť do hostinca', 'Zapnúť svetlo'], 3, 'Hostinec svieti.'],
  xkar44: ['Pomôž harmonikárovi nastúpiť a osuš harmoniku.', ['Podať ruku', 'Osušiť harmoniku'], 2, 'Harmonikár je vnútri.'],
  // Lazníčky idú sadiť: Domino kúri a dáva na ne pozor
  xlaz11: ['Nalož prepravky so sadenicami.', 'Naložiť prepravku', 4, 'Sadenice sú naložené.'],
  xlaz12: ['Dohliadni na nástup, žiadna nesmie stáť pri koľaji.', ['Odviesť ich od koľaje', 'Pomôcť prvej po schodíku', 'Pomôcť druhej po schodíku', 'Spočítať, či sú tri'], 4, 'Všetky tri sedia.'],
  xlaz13: ['Skontroluj miesto a až potom pusti lazníčky von.', ['Zapískať na diviaka', 'Pozrieť, či je pri lese pokoj', 'Pomôcť im vystúpiť', 'Podať sadenice', 'Spočítať, či sú tri'], 5, 'Lazníčky sú v bezpečí a sadia.'],
  xlaz14: ['Polej suché sadenice a nalož ich.', ['Nabrať vodu', 'Poliať sadenice', 'Naložiť prepravku', 'Naložiť prepravku'], 4, 'Sadenice majú vodu.'],
  xlaz15: ['Doveď lazníčky spod strechy k vlaku.', ['Zavolať na ne', 'Podať plachtu', 'Pomôcť im po mokrom schodíku', 'Spočítať, či sú tri'], 4, 'Všetky tri sedia v suchu.'],
  xlaz21: ['Privolaj tretiu lazníčku a pomôž jej nastúpiť.', ['Zapískať do lesa', 'Zavolať na ňu', 'Odviesť ju od koľaje', 'Spočítať, či sú tri'], 4, 'Sú všetky tri.'],
  xlaz22: ['Nájdi motyky a nalož ich.', ['Pozrieť za stanicu', 'Naložiť motyky', 'Zrátať motyky'], 3, 'Motyky sú vnútri.'],
  xlaz23: ['Počkaj, kým vlak stojí, a pomôž lazníčkam vystúpiť.', ['Pozrieť, či je nástupište voľné', 'Pomôcť im vystúpiť', 'Podať košík s hubami', 'Spočítať, či sú tri'], 4, 'Všetky tri sú doma.'],
  xlaz24: ['Utri kolesá a posyp koľaj.', ['Utrieť predné kolesá', 'Utrieť zadné kolesá', 'Posypať koľaj'], 3, 'Kolesá držia.'],
  // opravárske misie v Liptovskom Mikuláši: prácu robí vozmajster; { n, zle, dobre } = hľadanie kladivkom, chybný kus je zakaždým iný
  xmik41: ['Klop na kolesá a počúvaj. Dobré zvoní, prasknuté znie duto.', { n: 6, co: 'koleso', zle: 'zaznelo duto a krátko', dobre: 'zvoní čisto' }, 1, 'Prasknuté koleso je označené.'],
  xmik42: ['Kľakni ku klátikom a klop na ne.', { n: 6, co: 'klátik', zle: 'hrká, je voľný', dobre: 'drží', klatik: 1 }, 1, 'Voľný klátik je označený.'],
  xmik43: ['Hľadaj poslednú chybu, znie najtichšie.', { n: 8, co: 'pružina', zle: 'zaznela inak než ostatné', dobre: 'je v poriadku' }, 1, 'Tretia chyba je označená.'],
  xmik44: ['V hluku klop na kolesá, kým nenájdeš chybné.', { n: 8, co: 'koleso', zle: 'zaznelo duto', dobre: 'zvoní čisto' }, 1, 'Chybné koleso má na sebe kriedu.'],
  xmik45: ['Nájdi skrutku, ktorá chrčí.', { n: 6, co: 'skrutka', zle: 'chrčí, je povolená', dobre: 'drží pevne' }, 1, 'Skrutka je dotiahnutá.'],
  xmik51: ['Prejdi pozdĺž vlaku a nájdi zatvorený kohút.', { n: 8, co: 'kohút', zle: 'je zatvorený', dobre: 'je otvorený', ozn: 'Otvoriť kohút' }, 1, 'Kohút je otvorený, vlak znova brzdí.'],
  xmik52: ['Urob skúšku brzdy: skontroluj, či klátiky dosadli.', 'Poklepať klátik', 5, 'Všetky klátiky dosadli.'],
  xmik53: ['Zaisti vlak zarážkami.', ['Vziať zarážky', 'Položiť zarážku dopredu', 'Položiť zarážku dozadu', 'Skúsiť, či drží'], 4, 'Vlak je zaistený.'],
  xmik54: ['Vymeň prasknutú hadicu.', ['Zatvoriť kohúty', 'Odpojiť starú hadicu', 'Pripojiť novú hadicu', 'Otvoriť kohúty'], 4, 'Nová hadica drží tlak.'],
  xmik55: ['Rozohrej zamrznutý kohút.', ['Priložiť ohrievač', 'Poklepať na ľad', 'Otočiť kohút'], 3, 'Kohút sa točí.'],
  xmik61: ['Meraj ložiská teplomerom a nájdi horúce.', { n: 8, co: 'ložisko', zle: 'má 90 °C', dobre: 'má len 30 °C', ozn: 'Domazať a označiť', kl: 'Zmerať ďalšie' }, 1, 'Horúce ložisko chladne.'],
  xmik62: ['Zmeraj ložisko po jazde.', ['Zmerať teplotu', 'Zapísať teplotu'], 2, 'Teplota klesla.'],
  xmik63: ['Zmeraj ložisko naposledy.', ['Zmerať teplotu', 'Zavrieť kryt', 'Zapísať do knihy'], 3, 'Ložisko je studené.'],
  xmik64: ['Zisti, ktoré ložisko je naozaj horúce.', { n: 8, co: 'ložisko', zle: 'má 90 °C', dobre: 'má len 30 °C', ozn: 'Domazať a označiť', kl: 'Zmerať ďalšie' }, 1, 'Pravdu mal druhý snímač.'],
  xmik65: ['Doplň mazivo.', ['Vziať kanvu', 'Naliať mazivo', 'Zavrieť kryt'], 3, 'Mazivo je doplnené.'],
  // Zvolen, po stopách pancierových vlakov: Oprava za pár hodín
  xzvo51: ['Klop na kolesá a počúvaj. Dobré zvoní, prasknuté znie duto.', { n: 8, co: 'koleso', zle: 'zaznelo duto', dobre: 'zvoní čisto' }, 1, 'Chybné koleso je označené.'],
  xzvo52: ['Poklep klátiky, či po oprave dosadli.', 'Poklepať klátik', 5, 'Všetky klátiky dosadli.'],
  xzvo53: ['Dotiahni skrutky a zapíš opravy.', ['Dotiahnuť prvú skrutku', 'Dotiahnuť druhú skrutku', 'Zapísať opravy'], 3, 'Opravy sú zapísané.'],
  xzvo54: ['Prejdi pozdĺž vlaku a nájdi zatvorený kohút.', { n: 8, co: 'kohút', zle: 'je zatvorený', dobre: 'je otvorený', ozn: 'Otvoriť kohút' }, 1, 'Kohút je otvorený.'],
  // Čadca, Svetlá na Kysuciach: Tridsať promile
  xcad41: ['Doplň piesok do pieskovačov.', ['Otvoriť zásobník', 'Vziať vedro s pieskom', 'Nasypať piesok', 'Zavrieť zásobník'], 4, 'Pieskovače sú plné.'],
  xcad42: ['Klop na klátiky a nájdi ten, ktorý nedolieha.', { n: 8, co: 'klátik', zle: 'hrká, nedolieha', dobre: 'dolieha', klatik: 1 }, 1, 'Všetky klátiky doliehajú.'],
  xcad43: ['Vysyp piesok na mokré koľajnice.', ['Odhrnúť lístie', 'Posypať ľavú koľajnicu', 'Posypať pravú koľajnicu'], 3, 'Koľajnice sú suché.'],
  xcad44: ['Uvoľni primrznutý piesok.', ['Otvoriť zásobník', 'Rozbiť hrudy', 'Prefúknuť rúrku'], 3, 'Piesok sa sype.'],
  xcad45: ['Prejdi pozdĺž vlaku a nájdi zatvorený kohút.', { n: 8, co: 'kohút', zle: 'je zatvorený', dobre: 'je otvorený', ozn: 'Otvoriť kohút' }, 1, 'Kohút je otvorený.'],
  xzvo55: ['Upevni povolený plech.', ['Pritlačiť plech', 'Nasadiť skrutky', 'Dotiahnuť skrutky'], 3, 'Plech drží.'],
  // Čierna nad Tisou, Suchý prístav: Nočná zmena na hranici
  xcie51: ['Posvieť na dvere vozňov a nájdi tie, ktoré búchajú.', { n: 8, co: 'dvere', zle: 'sú voľné a búchajú', dobre: 'sú zavreté', kl: 'Posvietiť ďalej', ozn: 'Zavrieť a zaistiť' }, 1, 'Dvere sú zaistené.'],
  xcie52: ['Vymeň hadicu, z ktorej uniká vzduch.', ['Zatvoriť kohúty', 'Odpojiť starú hadicu', 'Pripojiť novú hadicu', 'Otvoriť kohúty'], 4, 'Nová hadica drží tlak.'],
  xcie53: ['Meraj ložiská teplomerom a nájdi teplé.', { n: 8, co: 'ložisko', zle: 'má 80 °C', dobre: 'má len 25 °C', ozn: 'Domazať a označiť', kl: 'Zmerať ďalšie' }, 1, 'Ložisko je namazané a chladne.'],
  xcie54: ['Oprav koncové svetlo na poslednom vozni.', ['Prejsť na koniec vlaku', 'Otvoriť kryt', 'Vymeniť žiarovku', 'Zavrieť kryt'], 4, 'Obe koncové svetlá svietia.'],
  xcie55: ['Klop na klátiky a nájdi voľný.', { n: 8, co: 'klátik', zle: 'hrká, je voľný', dobre: 'drží', klatik: 1 }, 1, 'Klátik je upevnený.'],
};
/** pomocníci, ktorí robia prácu pri zastávkach: [nadpis, kto na nich čaká] */
export const PRACA_ROLE = { domino: ['Domino', 'Karči'], vozmajster: ['Vozmajster', 'Vlak'], veterinar: ['Veterinár', 'Vlak'], strazca: ['Strážca zlata', 'Vlak'], strelec: ['Strelec', 'Vlak'], usporiadatel: ['Usporiadateľ', 'Vlak'], tunelar: ['Pomocník', 'Vlak'] };
/** čím je Domino pri úlohe: kuričom, elektrikárom alebo pomocníkom */
const REMESLO = { xkar11: 'Kurič', xkar12: 'Kurič', xkar14: 'Kurič', xkar42: 'Kurič', xkar13: 'Elektrikár', xkar15: 'Elektrikár', xkar43: 'Elektrikár', ...ZACHRANA_REMESLO };
const PRIKLADA = 6500; // ms medzi dvoma poleniami, kým sa stav kotla vráti od vodiča
/** úlohy podľa role, vozmajster má svoje medzi Dominovými */
const ULOHY = (rola) => (rola === 'veterinar' ? VETERINAR : rola === 'strazca' ? STRAZCA : rola === 'strelec' ? STRELEC : rola === 'usporiadatel' ? USPORIADATEL : rola === 'tunelar' ? HANDLOVA : DOMINO);
/** po týchto úlohách ide elektrina: dynamo sa roztočí a pri svadbe sa rozsvieti hostinec */
const SVETLO = { xkar13: 0, xkar43: 1, ...ZACHRANA_SVETLO };
const CAKA = 90, CAKA_PES = 180, CAKA_STR = 180, CAKA_USP = 240; // s, po ktorých prácu za Domina dokončí Fero; mieriť a strieľať trvá dlhšie, plný vlak čaká na hlásenie usporiadateľa

const VIETOR = 'xbun14'; // terč, ktorý sa kýve

export class Karci {
  /** h = { S, spol, udal, volby, snd, toast, esc, misia() = rozbehnutá misia, prud(ano), hostinec(ano), touch, klaves() = kláves činnosti pešo, farma() → FarmaMisia, fan() → Fanusikovia, kotol = { PARA, priloz } (src/kotol.js), mim() = vedie hráč mimoriadny vlak elektrárne?, strelba = Strelba (streľba strelca, bez nej má strelec tlačidlá) } */
  constructor(h) { this.h = h; this.t = 0; this.n = 0; this.k = ''; }
  get d() { const d = this.h.spol.d; return d && PRACA_ROLE[d.rola] ? d : null; }
  async posli(b) { if (this.ide) return; this.ide = 1; try { await this.h.spol.volaj(b); } finally { this.ide = 0; } }
  /** úloha misie, pri ktorej Karči práve stojí a Domino ju ešte neurobil: jej poradie alebo -1 */
  teraz() {
    const d = this.d, { udal } = this.h, u = udal.u, K = udal.h.kroky(), F = d && (d.rola === 'veterinar' ? this.h.farma() : d.rola === 'usporiadatel' ? this.h.fan() : null); if (F && d.vediem && F.predVet) return d.kar & 1 || !this.h.spol.druhy() ? -1 : 0; // veterinár a usporiadateľ majú prvú úlohu už pred odchodom
    if (!d || !d.vediem || !u || (u.faza !== 'stoji' && !(u.sc && u.sc.stoji && !u.sc.vys)) || !u.kr || !ULOHY(d.rola)[u.k] || /^x(mik|zvo|cie|cad|hut)/.test(u.k) !== (d.rola === 'vozmajster') || !K || !this.h.spol.druhy()) return -1; const n = K.L.indexOf(u.kr), i = n < 0 ? -1 : n + (F ? F.posunUloh : 0); return i >= 0 && !(d.kar >> i & 1) ? i : -1;
  }
  limit() { return { domino: CAKA, strelec: CAKA_STR, usporiadatel: CAKA_USP }[this.d.rola] || CAKA_PES; }
  /** má vlak ešte počkať na Domina? */
  caka() { return (this.teraz() >= 0 && this.cas < this.limit()) || (!!this.samUloha() && this.samT < CAKA_PES); }
  /** misie s oceľou idú aj bez druhého hráča: práca pri vlaku, ktorú vodič robí sám tlačidlami, kým vlak stojí; '' = žiadna */
  samUloha() { const d = this.d, u = this.h.udal.u; return u && u.kr && u.faza === 'stoji' && jeOcel(u.k) && this.samH !== u && !(d && d.vediem && d.rola === 'vozmajster' && this.h.spol.druhy()) ? u.k : ''; }
  sam(key, T) {
    const [t, tl, n, ok] = DOMINO[key], u = this.h.udal.u, { volby, snd, toast } = this.h, hl = tl && tl.n ? tl : null; if (this.samU !== u) { this.samU = u; this.samT = this.n = 0; this.k = ''; this.hi = -1; if (hl) this.hz = 1 + Math.floor(Math.random() * (hl.n - 1)); } this.samT += T;
    const f = () => { if (this.samU !== u || this.samH === u) return; this.n++; snd.beep(880, 0.06); if (this.n >= n) { this.samH = u; snd.beep(990, 0.25); toast(`<b>${ok}</b>`); } this.t = 1; this.krok(0); };
    volby.ukaz('karci', { nadpis: 'Práca pri vlaku', pod: hl ? '' : `${this.n} z ${n}`, text: `<b>Teraz:</b> ${hl && this.hi >= 0 ? `${this.hi + 1}. ${hl.co} ${this.hi === this.hz ? hl.zle : hl.dobre}.` : t}`, volby: hl ? this.hladaj(hl, f) : [{ t: Array.isArray(tl) ? tl[this.n] : tl, main: 1, f }] });
  }
  /** vodič: vlak odišiel od úlohy, ktorú druhý hráč nestihol. Server ju uzavrie bez zásluhy, aby pri ďalšej zastávke nerobil starú */
  nestihol(d) { const i = this.nes; if (i === undefined || i < 0) return; if (d.kar >> i & 1) { this.nes = -1; return; } if (Math.abs(this.h.S.v) > 1) this.posli({ akcia: 'karstoj', i, bez: 1 }); }
  /** hľadanie chybného kusu: ďalší poklep alebo označenie toho, ktorý zaznel naposledy */
  hladaj(q, f) {
    const zn = () => { this.t = 1; this.krok(0); }, tuk = () => { this.hi = (this.hi + 1) % q.n; if (this.h.tuk && !q.kl) this.h.tuk(q.klatik ? 'klatik' : 'koleso', q.klatik ? this.hi !== this.hz : this.hi === this.hz); else this.h.snd.beep(this.hi === this.hz ? 1200 : 700, 0.08); zn(); };
    const ozn = () => { if (this.hi === this.hz) return f(); this.h.snd.beep(300, 0.2); this.h.toast('Tento kus je v poriadku, hľadaj ďalej.', 'bad'); this.hi = (this.hi + 1) % q.n; zn(); };
    return [{ t: q.kl || (q.ozn ? 'Pozrieť ďalší' : 'Poklepať na ďalší kus'), main: 1, f: tuk }, ...(this.hi >= 0 ? [{ t: q.ozn || 'Označiť kriedou', f: ozn }] : [])];
  }
  bezCielov() { const s = this.h.strelba; if (s && s.C) s.zrus(); this.vi = -1; }
  /** vodič vidí tie isté ciele; keď strelec svoju prácu splní, rozbijú sa aj uňho */
  vodicCiele(d, i) {
    const s = this.h.strelba; if (!s || d.rola !== 'strelec') return; if (s.C && this.vi >= 0 && d.kar >> this.vi & 1) s.rozbi(); this.bezCielov();
    const c = i >= 0 && CIELE[this.h.udal.u.k]; if (c && s.zbran() && s.postav(c, { vietor: this.h.udal.u.k === VIETOR })) this.vi = i;
  }
  /** strelec: ciele, cvičné náboje a kanón. false = úloha sa robí tlačidlami (hľadanie, vlak bez kanóna, vlak už odišiel) */
  strielaj(d, key, k, D, T) {
    const s = this.h.strelba, c = CIELE[key], { volby, snd, toast } = this.h; if (d.rola !== 'strelec' || !s || !c || this.tla) return false; let i = 0; while (d.kar >> i & 1) i++;
    const ukaz = (text, v = []) => volby.ukaz('karci', { nadpis: PRACA_ROLE.strelec[0], pod: '', text: `<b>Teraz:</b> ${text}`, volby: v });
    if (this.trafil === k) { if (!this.ide && !(this.h.spol.d.kar >> i & 1)) this.posli({ akcia: 'karkrok', i }).then(() => { const e = this.d; if (e && e.kar >> i & 1) { this.trafil = ''; snd.beep(990, 0.25); toast(`<b>${D[3]}</b>`); } }); ukaz(D[3]); return true; } // pri výpadku siete sa hlásenie pošle znova
    if (!s.C) { // cudzí vlak sa po nástupe chvíľu stavia a po zastavení ešte dobieha
      this.cak += T; if (!s.zbran() || this.cak < 2.5) { if (this.cak > 12) { this.tla = 1; return false; } ukaz('Vlak zastavuje, priprav sa ku kanónu.'); return true; }
      if (!s.postav(c, { vietor: key === VIETOR, hotovo: () => { this.trafil = k; this.t = 1; } })) { this.tla = 1; return false; } s.sadni();
    }
    if (s.daleko()) { this.tla = 1; s.zrus(); return false; }
    const kan = s.h.kanon(), n = s.ostava(); ukaz(`${D[0]} ${s.n > 1 ? `Ostáva ${n} z ${s.n}. ` : ''}Máš cvičné náboje, zo zásoby vlaku sa neberú.`, kan.on ? [] : [{ t: 'Ku kanónu', main: 1, f: () => s.sadni() }]); return true;
  }
  /** vodič: druhý hráč je vo vlaku a kúri. Každé jeho priloženie (počítadlo zo servera) sa urobí aj v skutočnom kotle */
  kuricVodic(d) {
    const K = this.h.kotol; if (!K) return; const P = K.PARA, je = !!(d && d.vediem && d.rola === 'domino' && d.vovlaku && this.h.mim()); if (P.druhy !== +je) { P.druhy = +je; if (je) this.h.toast(`${this.h.esc(d.meno)} sa stará o oheň v kotle. Tlak pary teraz závisí od neho.`); }
    if (!d || !d.vediem || d.rola !== 'domino') { this.kur = undefined; this.pol = 0; return; } const n = d.kur || 0; if (this.kur === undefined) this.kur = n; if (n > this.kur) this.pol = Math.min(2, (this.pol || 0) + n - this.kur); this.kur = n;
    if (this.pol && !(P.prik > 0)) { const t = K.priloz(); if (t) this.pol = 0; else { this.pol--; this.h.toast('Domino priložil drevo do kotla.'); } }
  }
  /** vlastná postava druhého hráča v elektrárni (src/domino-hrac.js), alebo null, keď ju neovláda */
  hrac(d) { if (d.rola !== 'domino') { const P = this.h.pomocnik && this.h.pomocnik(); return P && P.zap && P.rola === d.rola ? P : null; } const D = d.rola === 'domino' && this.h.domino && this.h.domino(), H = D && D.s && D.s.ja && D.hrac; return H && H.zap && D.d ? H : null; }
  /** kam má druhý hráč ísť */
  kde(k, co) { return `${k.cez ? k.cez + ' ' : ''}${co}: žltá šípka, ${Math.max(1, Math.round(k.d))} m ${k.slovo}.`; }
  /** druhý hráč medzi zastávkami: stráži oheň a prikladá. Stav kotla posiela vodič s polohou vlaku. false = nevezie sa alebo misia nebeží */
  kuric(d) {
    const { volby, S, snd, spol, kotol } = this.h, q = d.rola === 'domino' && S.sleduj === d.s && spol.druhy(), k = q && q.d && q.d.kot; if (!k || !k[3]) return false; const [tlak, ohen, drevo] = k, zien = k[3] % 10 > 4 ? Math.floor(k[3] / 10) % 4 : 0, now = performance.now(), ide = now - (this.tP || -1e9) < PRIKLADA;
    if (kotol) Object.assign(kotol.PARA, { tlak: tlak / 10, ohen: ohen / 100, uhlie: drevo / 100 }); if (ohen < 30 && !this.slabo) snd.radio(0.6); this.slabo = ohen < 30;
    const text = ide ? 'Drevo je v kotle, oheň o chvíľu zosilnie.' : drevo < 1 ? 'Drevo došlo. Doplní sa, keď vlak zastaví v stanici.' : ohen > 88 ? 'V kotle je dreva dosť. Chvíľu počkaj, ďalšie by oheň udusilo.' : ohen < 30 ? 'Oheň dohasína, hneď prilož drevo!' : ohen < 60 ? 'Oheň slabne, prilož drevo.' : tlak < 90 ? 'Tlak je nízky, prilož ešte.' : 'Oheň horí dobre. Keď klesne pod 60 %, prilož.';
    const H = this.hrac(d), smie = !ide && drevo >= 1 && ohen <= 88; if (H) H.kuri = smie && ohen < 60 ? 1 : 0; const kam = H && smie ? H.kam({ x: -0.27, z: -1.05, dnu: 1 }) : null, V = [], daj = () => { if (this.ide || performance.now() - (this.tP || -1e9) < PRIKLADA) return; this.tP = performance.now(); snd.hit(0.12, 180); this.posli({ akcia: 'kurpriloz' }); this.t = 1; this.krok(0); }, priloz = H ? () => { H.kuri = 1; H.rob('', 0, daj); this.t = 1; this.krok(0); } : daj; if (smie && (!H || (kam.tu && !H.praca))) V.push({ t: 'Priložiť drevo', main: 1, f: priloz }); if (H) H.akcia = V.length ? priloz : null;
    const P = POSTUPY[misiaId(k[3])]; V.push({ t: this.pst ? 'Skryť postup' : 'Môj postup', f: () => { this.pst = !this.pst; this.t = 1; this.krok(0); } });
    volby.ukaz('karci', { nadpis: 'Kurič', pod: `tlak ${(tlak / 10).toFixed(1).replace('.', ',')} baru, oheň ${ohen} %${zien ? `, lazníčky ${zien}` : ''}`, text: `<b>Teraz:</b> ${text}${kam && !kam.tu && ohen < 60 ? ` ${kam.cez ? kam.cez + ' ' : ''}Kotol je ${Math.max(1, Math.round(kam.d))} m ${kam.slovo}.` : ''}${this.pst && P ? '<br>' + P.k2.map((t, i) => `${i + 1}. ${t}`).join('<br>') : ''}`, volby: V }); return true;
  }
  /** svetlá podľa misie: na začiatku je tma, po poslednej úlohe sa rozsvieti a svieti ďalej */
  svetla() {
    const m = this.h.misia && this.h.misia(); if (!m || !/^h(karci[1-4]|zach\d)$/.test(m.vl || '')) return; if (this.ms !== m.id) { this.ms = m.id; this.sv = 0; this.h.prud(0); if (m.vl === 'hkarci4') this.h.hostinec(false); }
    const q = !this.sv && m.kroky && m.kroky.L.find((x) => x.k in SVETLO && x.s === 'ok'); if (q) { this.sv = 1; this.h.prud(1); if (SVETLO[q.k]) this.h.hostinec(true); }
  }
  /** pomocník pri bežnom vlaku príde k práci vlastnou postavou (src/pomocnik-hrac.js); pri hľadaní chyby obchádza kusy po jednom a chybný označí */
  pesi(H, key, D, hl, f, T) {
    const [t, tl, n] = D, d = this.d, m = hl ? hl.n : n, i = hl ? (this.hi + 1) % hl.n : this.n, bez = hl ? hl.kl || (hl.ozn ? 'Pozrieť ďalší' : 'Poklepať na ďalší kus') : Array.isArray(tl) ? tl[i] : tl, c = H.ciel(key, i, m, hl ? `${hl.co} ${bez}` : bez), k = H.kam(c), robi = !!H.praca, zn = () => { this.t = 1; this.krok(0); }, ide = Math.abs(this.h.S.v) > 0.05 && !c.dnu; // za jazdy sa von nedá
    const E = this.h.touch ? '' : ` Stlač <b>${this.h.klaves()}</b>.`, V = [], urob = () => { H.rob(c, hl ? () => this.hladaj(hl, f)[0].f() : f); zn(); }, tuB = hl && this.hi >= 0 && !robi && H.kam(H.ciel(key, this.hi, m, bez)).tu;
    this.chodi = k.tu || robi || ide ? 0 : (this.chodi || 0) + T; H.ukaz(k); if (!robi) { if (k.tu) V.push({ t: bez, main: 1, f: urob }); else if (k.pomoc) V.push({ t: k.pomoc.t, main: 1, f: () => { k.pomoc.f(); zn(); } }); if (tuB) V.push({ t: hl.ozn || 'Označiť kriedou', main: this.hi === this.hz, f: () => { if (this.hi === this.hz) return f(); this.h.snd.beep(300, 0.2); this.h.toast('Tento kus je v poriadku, hľadaj ďalej.', 'bad'); } }); if ((this.chodi > 25 || H.zasek > 3) && !k.tu && !ide) V.push({ t: 'Presunúť ma na miesto', f: () => { H.presun(c); zn(); } }); } { const q = V.find((x) => x.main); H.akcia = q ? q.f : null; }
    const posl = hl && this.hi >= 0 ? ` ${this.hi + 1}. ${hl.co} ${this.hi === this.hz ? hl.zle : hl.dobre}.` : '', cesta = ide ? ' Von pôjdeš, keď vlak zastaví.' : k.d ? ` ${hl ? `Ďalš${/[aá]$/.test(hl.co) ? 'ia' : /[oe]$/.test(hl.co) ? 'ie' : 'í'} ${hl.co}` : bez}: žltá šípka, ${Math.max(1, Math.round(k.d))} m ${k.slovo}.` : '';
    this.h.volby.ukaz('karci', { nadpis: d.rola === 'tunelar' ? handlovaMeno(key) : PRACA_ROLE[d.rola][0], pod: hl ? '' : `${this.n} z ${n}`, text: `<b>Teraz:</b> ${robi ? `${bez}…` : `${posl ? posl.trim() : t}${k.cez && !ide ? ' ' + k.cez : ''}${k.tu || k.pomoc || (tuB && this.hi === this.hz) ? E : cesta}`}`, volby: V });
  }
  krok(dt) {
    if (this.h.strelba) this.h.strelba.krok(dt); if ((this.t += dt) < 0.4) return; const T = this.t; this.t = 0; this.svetla(); const d = this.d; this.kuricVodic(d); const { volby, snd, toast, spol } = this.h; { const sam = this.samUloha(); if (sam) return this.sam(sam, T); } if (!d) { if (volby.je('karci')) volby.ukaz('karci', null); this.k = ''; this.bezCielov(); return; }
    if (d.vediem) { const i = this.teraz(), k = i < 0 ? '' : (this.h.udal.u ? this.h.udal.u.k : '') + i; if (k !== this.k) { if (this.k && this.cas >= this.limit()) this.nes = +this.k.slice(-1); this.k = k; this.cas = 0; this.vodicCiele(d, i); } if (i < 0) this.nestihol(d); else this.nes = -1; if (i >= 0) { this.cas += T; if (!(d.karc > i)) this.posli({ akcia: 'karstoj', i }); } if (volby.je('karci')) volby.ukaz('karci', null); return; }
    { const H = this.hrac(d); if (H) { H.akcia = null; H.kuri = 0; } } let i = 0; while (d.kar >> i & 1) i++; const key = i < d.karc ? d.kark[i] : '', D = ULOHY(d.rola)[key], k = D ? key + i : ''; if (k !== this.k) { const o = this.k ? +this.k.slice(-1) : -1; if (o >= 0 && d.kar >> o & 1 && (d.karx || 0) > (this.kx || 0)) toast('Vlak už musel ísť ďalej, túto úlohu dokončila hra. Priprav sa na ďalšiu.', '', 8000); this.kx = d.karx || 0; this.k = k; this.n = 0; this.chodi = 0; this.tla = 0; this.cak = 0; this.bezCielov(); if (D) snd.radio(0.6); }
    if (D && this.strielaj(d, key, k, D, T)) return;
    if (!D) { if (!this.kuric(d) && volby.je('karci')) volby.ukaz('karci', null); return; }
    const [t, tl, n, ok] = D, [nad, kto] = PRACA_ROLE[d.rola], hl = tl && tl.n ? tl : null; if (hl && this.hk !== k) { this.hk = k; this.hz = 1 + Math.floor(Math.random() * (hl.n - 1)); this.hi = -1; } const f = () => { if (this.ide || this.k !== k || this.n >= n) return; this.n++; snd.beep(880, 0.06); if (d.rola === 'domino' && this.n < n) spol.volaj({ akcia: 'karkrok', i, n: this.n }); /* vodič vidí, kde Domino práve pracuje */ if (this.n >= n) this.posli({ akcia: 'karkrok', i }).then(() => { const e = this.d; if (e && e.kar >> i & 1) { snd.beep(990, 0.25); toast(`<b>${ok}</b>`); } else this.n = 0; }); this.t = 1; this.krok(0); };
    const H = this.hrac(d); if (H && d.rola !== 'domino') { if (this.n < n) this.pesi(H, key, D, hl, f, T); else volby.ukaz('karci', { nadpis: d.rola === 'tunelar' ? handlovaMeno(key) : nad, text: ok, volby: [] }); return; }
    if (H && this.n < n) { // Domino je druhý hráč, k práci musí prísť vlastnou postavou a urobí ju na mieste
      const c = H.ciel(key, this.n), kam = H.kam(c), robi = !!H.praca, bez = c.zdvih ? (key.startsWith('xlaz') ? 'Zdvihnúť prepravku' : /^xkar11|^xzach41|^xzach25/.test(key) ? 'Zdvihnúť poleno' : 'Zdvihnúť náklad') : Array.isArray(tl) ? tl[this.n] : tl, urob = () => { H.rob(key, this.n, f); this.t = 1; this.krok(0); }; const ide = Math.abs(this.h.S.v) > 0.05 && !c.dnu; /* za jazdy sa von nedá */ this.chodi = kam.tu || robi || ide ? 0 : (this.chodi || 0) + T; H.akcia = kam.tu && !robi ? urob : null;
      return void volby.ukaz('karci', { nadpis: REMESLO[key] || nad, pod: `${this.n} z ${n}`, text: `<b>Teraz:</b> ${robi ? `${bez}…` : kam.tu ? `${t}${this.h.touch ? '' : ` Stlač <b>${this.h.klaves()}</b>.`}` : `${t} ${this.kde(kam, bez)}`}`, volby: robi ? [] : kam.tu ? [{ t: bez, main: 1, f: urob }] : this.chodi > 25 ? [{ t: 'Presunúť ma na miesto', f: () => { H.presun(key, this.n); this.t = 1; } }] : [] });
    }
    volby.ukaz('karci', { nadpis: d.rola === 'tunelar' ? handlovaMeno(key) : REMESLO[key] || nad, pod: hl ? '' : `${Math.min(this.n, n)} z ${n}`, text: `<b>Teraz:</b> ${t} ${hl && this.hi >= 0 ? `${this.hi + 1}. ${hl.co} ${this.hi === this.hz ? hl.zle : hl.dobre}.` : `${kto} stojí a čaká na teba.`}`, volby: this.n < n && hl ? this.hladaj(hl, f) : this.n < n ? [{ t: Array.isArray(tl) ? tl[this.n] : tl, main: 1, f }] : [] });
  }
}
/** sú otvorené opravárske misie pre dvoch? */
export const maOpravar = (misie) => !!(misie && (misie.hlavne || []).some((m) => /^(hmik[456]|hzvo5|hcie5|hcad4|hhut[1-5])$/.test(m.id)));
/** má hráč Karčiho misie v ponuke? (server ich posiela až po kúpe podielu) */
export const maKarciho = (misie) => !!(misie && (misie.hlavne || []).some((m) => /^h(karci|zach)\d$/.test(m.id)));
