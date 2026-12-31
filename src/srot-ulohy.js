// Úlohy vozmajstra v misiách zo šrotoviska Bytča (data/misie-srot.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
// Nové druhy: cas = sekundy na celú úlohu (druhý hráč má dvojnásobok, musí prejsť pešo), dobre ako zoznam = pri každom kuse niečo iné, vaha = nakladanie bagrom podľa váhy.
import { PRED_KNA } from './kosice-ulohy.js';
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const SROT = {
  // Čo magnet nezdvihne
  xbyt11: ['Prikladaj magnet na kôpky šrotu. Železo zdvihne, keramiku nie.', { n: 9, co: 'kôpka', zle: 'nechala na zemi biely krúžok, magnet ho nezdvihol', dobre: ['visí na magnete celá', 'sa zdvihla do posledného klinca', 'visí na magnete, je to samé železo'], kl: 'Priložiť magnet ďalej', ozn: 'Zobrať krúžok zo zeme', cas: 75, neskoro: 'Kuriér sa vrátil, uvidel svetlo a ušiel. Ložisko nájde polícia, ty odvez vlak.' }, 1, 'Máš ho. Je to ukradnuté keramické ložisko.'],
  xbyt12: ['Schovaj ložisko a na jeho miesto daj kus dreva.', ['Zabaliť ložisko do handry', 'Schovať ho do rušňa', 'Dať do škatule drevený krúžok', 'Položiť škatuľu na vozeň'], 4, 'Kto si príde po škatuľu, odnesie si drevo.'],
  xbyt13: ['Zapíš, čo vidíš, a ohlás to polícii.', ['Pozrieť sa na auto za plotom', 'Zapísať farbu auta', 'Zapísať číslo auta', 'Ohlásiť to polícii'], 4, 'Polícia auto pozná a už ho hľadá.'],
  // Uhorčík zasa utiekol
  xbyt21: ['Nazri do vozňov a nájdi plechového zbojníka.', { n: 6, co: 'vozeň', zle: 'ukrýva niekoho v klobúku', dobre: ['vezie starú vaňu', 'vezie tri bicykle bez kolies', 'vezie plechového kohúta z komína', 'vezie bránu, ale bez plota'], kl: 'Nazrieť do ďalšieho', ozn: 'Vytiahnuť ho von' }, 1, 'Je to len plechový strašiak z poľa. Uhorčík je zase preč.'],
  xbyt22: ['Z jedného vozňa trčí plechová noha. Nájdi ju.', { n: 6, co: 'vozeň', zle: 'má von vystrčenú nohu v čižme', dobre: ['vezie pračku a v nej jednu ponožku', 'vezie korunu z detského kolotoča', 'vezie dvere od Škodovky', 'vezie sto plechoviek od kompótu'], kl: 'Nazrieť do ďalšieho', ozn: 'Potiahnuť za nohu' }, 1, 'Noha patrí figuríne z výkladu. Uhorčík je zase preč.'],
  xbyt23: ['Vo vozni niečo hrá. Nájdi, čo to je.', { n: 6, co: 'vozeň', zle: 'píska, akoby v ňom sedel zbojník s fujarou', dobre: ['je ticho a vezie radiátor', 'je ticho a vezie starý sporák', 'vŕzga, ale to len vrátka', 'je ticho a vezie poštovú schránku'], kl: 'Počúvať ďalší', ozn: 'Pozrieť, kto hrá' }, 1, 'Fúka vietor do starej rúry. Uhorčík je zase preč.'],
  xbyt24: ['Zavri dvierka vozňa, nech už nikto neutečie.', ['Zavrieť dvierka', 'Zaistiť závoru', 'Zavesiť na ne tabuľku Tu nie je'], 3, 'Dvierka držia. Uhorčík za nimi aj tak nebol.'],
  // Šesťdesiat ton
  xbyt31: ['Dolož bagrom tri vozne. Na každom má byť 58 až 60 ton nákladu.', { vaha: [[41.5, 'Prvý'], [36.2, 'Druhý'], [45.8, 'Posledný']], od: 58, do: 60 }, 1, 'Tri vozne sú naložené presne, môže sa ísť.'],
  xbyt32: ['Prejdi vlak a pozri, či z vozňa niečo netrčí.', { n: 6, co: 'vozeň', zle: 'má cez bok vytrčenú rúru', dobre: 'je v poriadku', kl: 'Pozrieť ďalší', ozn: 'Zatlačiť rúru dovnútra' }, 1, 'Nič netrčí.'],
  xbyt33: ['Nájdi v šrote uzavretú nádobu, do pece nesmie.', { n: 6, co: 'vozeň', zle: 'má navrchu zavretú fľašu na plyn', dobre: 'je čistý', kl: 'Skontrolovať ďalší', ozn: 'Vyložiť fľašu' }, 1, 'Fľaša je vonku, šrot môže do pece.'],
  xbyt34: ['Vo vozňoch stojí voda, tá do pece nesmie. Vypusti ju.', 'Uvoľniť odtok', 4, 'Voda vytiekla.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeSrot = (k) => !!SROT[k];
/** úlohy, ktoré prídu ešte pred odchodom z areálu, kým sa vlak nakladá */
export const PRED_ODCHODOM = new Set(['xbyt11', 'xbyt31', 'xpez31' /* lístky v Pezinku */, 'xboh11', 'xboh12', 'xboh21', ...PRED_KNA, 'xleo11' /* cisterny sa prezrú ešte na vlečke liehovaru */, 'xvaz31' /* lopaty sa rozdajú ešte pred odchodom, data/misie-vaznica.json */, 'xele11', 'xele15', 'xkar25', 'xkar32', 'xkar42', 'xkor22', 'xkor31', 'xkor34', 'xkor43' /* kratšie trasy: robí sa to ešte v prvej stanici */]);
const DRAPAK = [['Plný drapák, asi 6 t', 6], ['Pol drapáka, asi 3 t', 3], ['Za hrsť, asi 1 t', 1]], t1 = (x) => x.toFixed(1).replace('.', ',') + ' t';
/** nakladanie podľa váhy: v = { i: koľký vozeň, t: tony, posl }; hotovo = všetky vozne sú v medziach */
export class Vaha {
  constructor(q, rnd = Math.random) { this.q = q; this.rnd = rnd; this.i = 0; this.t = q.vaha[0][0]; this.posl = ''; }
  /** drapák nikdy nenaberie presne toľko, koľko má */
  naber(m) { const x = Math.round(m * (0.75 + this.rnd() * 0.5) * 10) / 10; this.t = Math.round((this.t + x) * 10) / 10; this.posl = `Pribudlo ${t1(x)}.`; }
  uber() { const x = Math.round((1.5 + this.rnd() * 1.5) * 10) / 10; this.t = Math.round((this.t - x) * 10) / 10; this.posl = `Bager odobral ${t1(x)}.`; }
  get presne() { return this.t >= this.q.od && this.t <= this.q.do; }
  /** zapíše vozeň; true = bol posledný */
  zapis() { if (!this.presne) return false; if (++this.i >= this.q.vaha.length) return true; this.t = this.q.vaha[this.i][0]; this.posl = 'Ide ďalší vozeň.'; return false; }
  get text() { return `${this.posl ? this.posl + ' ' : ''}${this.q.vaha[Math.min(this.i, this.q.vaha.length - 1)][1]} vozeň: váha ukazuje <b>${t1(this.t)}</b>, má byť ${this.q.od} až ${this.q.do} t.${this.t > this.q.do ? ' Je preťažený, časť odober.' : this.presne ? ' To je presne.' : ''}`; }
  /** tlačidlá; zn = prekresliť, f = celá úloha je hotová */
  volby(zn, f) { const B = (t, g, main) => ({ t, main, f: () => { g(); zn(); } }); return this.presne ? [{ t: 'Zapísať váhu', main: 1, f: () => (this.zapis() ? f() : zn()) }] : this.t > this.q.do ? [B('Odobrať časť', () => this.uber(), 1)] : DRAPAK.map(([t, m], i) => B(t, () => this.naber(m), !i)); }
}
